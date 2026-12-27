import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_TEXT = "gemini-helium";

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    const err = new Error(
      "AI service is not configured yet. Please check the API key in Settings > Secrets."
    ) as Error & { statusCode?: number };
    err.statusCode = 500;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const CACHE_MAX_ENTRIES = 60;
const responseCache = new Map<string, { expiresAt: number; payload: unknown }>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function getCachedResponse<T>(key: string): T | null {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  return entry.payload as T;
}

function setCachedResponse(key: string, payload: unknown): void {
  if (responseCache.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(key, { expiresAt: Date.now() + CACHE_TTL_MS, payload });
}

function isRateLimitError(err: unknown): boolean {
  const anyErr = err as { status?: number; statusCode?: number; message?: string };
  const status = anyErr?.statusCode || anyErr?.status || 0;
  const msg = String(anyErr?.message || "").toLowerCase();
  return (
    status === 429 ||
    msg.includes("resource_exhausted") ||
    msg.includes("rate exceeded") ||
    msg.includes("rate limit") ||
    msg.includes("too many requests") ||
    msg.includes("quota")
  );
}

function isTransientError(err: unknown): boolean {
  const anyErr = err as { status?: number; statusCode?: number; message?: string };
  const status = anyErr?.statusCode || anyErr?.status || 0;
  return isRateLimitError(err) || status === 503 || status === 504;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries && isTransientError(err)) {
        const baseDelay = isRateLimitError(err) ? 1100 * 2 ** attempt : 600 * 2 ** attempt;
        const jitter = Math.floor(Math.random() * 350);
        await sleep(baseDelay + jitter);
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

async function runDeduped<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const cached = getCachedResponse<T>(key);
  if (cached !== null) return cached;

  const existing = inFlightRequests.get(key);
  if (existing) return existing as Promise<T>;

  const promise = runWithRetry(fn)
    .then((result) => {
      setCachedResponse(key, result);
      return result;
    })
    .finally(() => {
      inFlightRequests.delete(key);
    });

  inFlightRequests.set(key, promise);
  return promise;
}

function mapAiError(err: unknown): { status: number; message: string; retryAfterSec?: number } {
  const anyErr = err as { status?: number; statusCode?: number; message?: string };
  const rawStatus = anyErr?.statusCode || anyErr?.status || 500;
  const rawMessage = anyErr?.message || "AI request failed. Please try again.";

  if (
    rawStatus === 403 ||
    rawMessage.includes("PERMISSION_DENIED") ||
    rawMessage.includes("API_KEY_INVALID")
  ) {
    return {
      status: 403,
      message: "Please check your Gemini API key in Settings > Secrets and try again.",
    };
  }
  if (isRateLimitError(err)) {
    return {
      status: 429,
      retryAfterSec: 12,
      message: "Too many requests right now. Please wait a few seconds and try again.",
    };
  }
  return {
    status: rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500,
    message: rawMessage,
  };
}

function parseJsonSafe<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  const trimmed = raw.trim().replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    return fallback;
  }
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    const accept = String(req.headers["accept-encoding"] || "");
    const shouldCompress =
      req.method === "GET" &&
      !req.path.startsWith("/api/") &&
      (accept.includes("br") || accept.includes("gzip"));
    if (!shouldCompress) {
      next();
      return;
    }
    const origSend = res.send.bind(res);
    res.send = (body: unknown) => {
      const contentType = String(res.getHeader("Content-Type") || "");
      const compressible =
        typeof body === "string" ||
        (Buffer.isBuffer(body) &&
          /^(text\/|application\/(javascript|json|xml)|image\/svg\+xml)/i.test(contentType));
      if (!compressible || res.headersSent || res.getHeader("Content-Encoding")) {
        return origSend(body);
      }
      const raw = Buffer.isBuffer(body) ? body : Buffer.from(body, "utf8");
      if (raw.length < 1024) return origSend(body);
      res.setHeader("Vary", "Accept-Encoding");
      if (accept.includes("br")) {
        res.setHeader("Content-Encoding", "br");
        res.removeHeader("Content-Length");
        return origSend(zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }));
      }
      res.setHeader("Content-Encoding", "gzip");
      res.removeHeader("Content-Length");
      return origSend(zlib.gzipSync(raw, { level: 6 }));
    };
    next();
  });
  app.use(express.json({ limit: "1mb" }));

  // 1. AI Ad Account Audit
  app.post("/api/ai/ad-audit", async (req, res) => {
    try {
      const {
        brandName = "",
        platform = "Meta Ads",
        niche = "",
        monthlyBudget = "",
        currentRoas = "",
        aov = "",
        grossMargin = "",
        challenge = "",
      } = req.body ?? {};

      if (!String(niche).trim() && !String(challenge).trim()) {
        res.status(400).json({ error: "Please provide at least your niche or main scaling challenge." });
        return;
      }

      const ai = getAiClient();
      const prompt = [
        `Perform a concise, practical paid media & creative strategy audit for the following ecommerce/D2C brand:`,
        `- Brand: ${String(brandName).slice(0, 120) || "Not provided"}`,
        `- Primary Platform: ${String(platform).slice(0, 60)}`,
        `- Niche / Product: ${String(niche).slice(0, 200) || "Not provided"}`,
        `- Monthly Ad Budget: ${String(monthlyBudget).slice(0, 80) || "Not provided"}`,
        `- Current ROAS: ${String(currentRoas).slice(0, 60) || "Not provided"}`,
        `- Average Order Value (AOV): ${String(aov).slice(0, 60) || "Not provided"}`,
        `- Gross Margin %: ${String(grossMargin).slice(0, 60) || "Not provided"}`,
        `- Main Challenge / Goal: ${String(challenge).slice(0, 600) || "Scale profitably"}`,
        ``,
        `Ground recommendations in real unit economics (break-even ROAS = 1 / grossMarginDecimal when margin is provided), creative testing velocity, funnel bottlenecks, and practical media buying.`,
      ].join("\n");

      const cacheKey = `audit:${prompt.toLowerCase()}`;
      const parsed = await runDeduped(cacheKey, async () => {
        const interaction = await ai.interactions.create({
          model: MODEL_TEXT,
          system_instruction:
            "You are a senior performance marketer and creative strategist specializing in Meta, TikTok, Google, and Snapchat Ads. Be sharp, realistic, and grounded in unit economics—no fluff.",
          input: prompt,
          store: false,
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: {
              type: "object",
              properties: {
                healthScore: {
                  type: "integer",
                  description: "Estimated account readiness score from 1 to 100.",
                },
                breakEvenNote: {
                  type: "string",
                  description: "Short note explaining break-even ROAS or margin target.",
                },
                summary: {
                  type: "string",
                  description: "2-3 sentence executive diagnosis.",
                },
                quickWins: {
                  type: "array",
                  items: { type: "string" },
                  description: "Exactly 3 immediate high-impact actions.",
                },
                creativeAngles: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      title: { type: "string" },
                      hook: { type: "string" },
                      format: { type: "string" },
                    },
                    required: ["title", "hook", "format"],
                  },
                  description: "Exactly 3 ad creative angles to test.",
                },
                thirtyDayPlan: {
                  type: "array",
                  items: { type: "string" },
                  description: "3-4 phased milestones for the next 30 days.",
                },
              },
              required: [
                "healthScore",
                "breakEvenNote",
                "summary",
                "quickWins",
                "creativeAngles",
                "thirtyDayPlan",
              ],
            },
          },
        });
        const result = parseJsonSafe<Record<string, unknown> | null>(interaction.output_text, null);
        if (!result) {
          const formatErr = new Error("Received an unexpected response format. Please retry.") as Error & {
            statusCode?: number;
          };
          formatErr.statusCode = 502;
          throw formatErr;
        }
        return result;
      });

      res.json(parsed);
    } catch (err) {
      const mapped = mapAiError(err);
      if (mapped.retryAfterSec) {
        res.setHeader("Retry-After", String(mapped.retryAfterSec));
      }
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 2. AI Ad Copy & Hook Lab
  app.post("/api/ai/creative-brief", async (req, res) => {
    try {
      const {
        product = "",
        audience = "",
        platform = "Meta Ads",
        goal = "Purchases / Conversions",
        tone = "Direct & Punchy",
        offer = "",
      } = req.body ?? {};

      if (!String(product).trim()) {
        res.status(400).json({ error: "Please describe your product or service." });
        return;
      }

      const ai = getAiClient();
      const prompt = [
        `Generate a high-converting ad creative pack:`,
        `- Product / Service: ${String(product).slice(0, 300)}`,
        `- Target Audience: ${String(audience).slice(0, 200) || "Broad D2C buyers"}`,
        `- Platform: ${String(platform).slice(0, 60)}`,
        `- Campaign Goal: ${String(goal).slice(0, 100)}`,
        `- Tone: ${String(tone).slice(0, 80)}`,
        `- Offer / Angle: ${String(offer).slice(0, 200) || "Strong value proposition"}`,
      ].join("\n");

      const cacheKey = `creative:${prompt.toLowerCase()}`;
      const parsed = await runDeduped(cacheKey, async () => {
        const interaction = await ai.interactions.create({
          model: MODEL_TEXT,
          system_instruction:
            "You are an expert direct-response ad copywriter and creative strategist. Write crisp, scroll-stopping hooks, primary ad copy, headlines, and a short UGC video script tailored to the specified platform.",
          input: prompt,
          store: false,
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: {
              type: "object",
              properties: {
                hooks: {
                  type: "array",
                  items: { type: "string" },
                  description: "5 short scroll-stopping opening hooks.",
                },
                primaryTexts: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      angle: { type: "string" },
                      copy: { type: "string" },
                    },
                    required: ["angle", "copy"],
                  },
                  description: "3 distinct primary ad copy variations.",
                },
                headlines: {
                  type: "array",
                  items: { type: "string" },
                  description: "5 punchy ad headlines (under 10 words each).",
                },
                videoScript: {
                  type: "object",
                  properties: {
                    hook: { type: "string" },
                    problem: { type: "string" },
                    proof: { type: "string" },
                    cta: { type: "string" },
                  },
                  required: ["hook", "problem", "proof", "cta"],
                },
                ctaOptions: {
                  type: "array",
                  items: { type: "string" },
                  description: "3 recommended call-to-action phrases.",
                },
              },
              required: ["hooks", "primaryTexts", "headlines", "videoScript", "ctaOptions"],
            },
          },
        });
        const result = parseJsonSafe<Record<string, unknown> | null>(interaction.output_text, null);
        if (!result) {
          const formatErr = new Error("Received an unexpected response format. Please retry.") as Error & {
            statusCode?: number;
          };
          formatErr.statusCode = 502;
          throw formatErr;
        }
        return result;
      });

      res.json(parsed);
    } catch (err) {
      const mapped = mapAiError(err);
      if (mapped.retryAfterSec) {
        res.setHeader("Retry-After", String(mapped.retryAfterSec));
      }
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 3. AI Performance Marketing Strategy Chat (stateless multi-turn)
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
      const sanitized: Array<{ role: "user" | "assistant"; text: string }> = [];
      for (const m of rawMessages.slice(-12)) {
        if (m && typeof m === "object") {
          const role = (m as { role?: unknown }).role;
          const text = (m as { text?: unknown }).text;
          if ((role === "user" || role === "assistant") && typeof text === "string") {
            const trimmed = text.trim();
            if (trimmed.length > 0) {
              sanitized.push({ role, text: trimmed.slice(0, 2000) });
            }
          }
        }
      }

      if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== "user") {
        res.status(400).json({ error: "Please send a valid message." });
        return;
      }

      const ai = getAiClient();
      const inputSteps = sanitized.map((msg) => {
        if (msg.role === "assistant") {
          return {
            type: "model_output" as const,
            content: [{ type: "text" as const, text: msg.text }],
          };
        }
        return {
          type: "user_input" as const,
          content: [{ type: "text" as const, text: msg.text }],
        };
      });

      const interaction = await runWithRetry(() =>
        ai.interactions.create({
          model: MODEL_TEXT,
          system_instruction:
            "You are a concise, senior performance marketing & creative strategy advisor for ecommerce brands across Meta, TikTok, Google, and Snapchat Ads. Reply clearly in plain text (short paragraphs or numbered bullets, no excessive hype). Match the user's language (English or Roman Urdu). Focus on practical paid media, unit economics, CRO, and creative testing advice.",
          input: inputSteps,
          store: false,
        })
      );

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: "Empty response from AI. Please try again." });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const mapped = mapAiError(err);
      if (mapped.retryAfterSec) {
        res.setHeader("Retry-After", String(mapped.retryAfterSec));
      }
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Serve frontend: Vite middleware in development, static dist in production
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(
        express.static(distDir, {
          maxAge: "30d",
          etag: true,
          setHeaders: (res, filePath) => {
            if (filePath.endsWith(".html")) {
              res.setHeader("Cache-Control", "no-cache");
            } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
              res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
            } else if (filePath.includes(`${path.sep}images${path.sep}`)) {
              res.setHeader("Cache-Control", "public, max-age=604800, stale-while-revalidate=86400");
            }
          },
        })
      );
      app.get("*", (req, res) => {
        if (req.path.startsWith("/api/")) {
          res.status(404).json({ error: "API route not found." });
          return;
        }
        res.setHeader("Cache-Control", "no-cache");
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
