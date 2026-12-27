import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  MessageSquare,
  Send,
  Sparkles,
  Target,
  Trash2,
  Wand2,
} from "lucide-react";
import { Link } from "@/src/lib/router";

type AiTab = "audit" | "creative" | "chat";

interface AdAuditResult {
  healthScore: number;
  breakEvenNote: string;
  summary: string;
  quickWins: string[];
  creativeAngles: Array<{ title: string; hook: string; format: string }>;
  thirtyDayPlan: string[];
}

interface CreativeBriefResult {
  hooks: string[];
  primaryTexts: Array<{ angle: string; copy: string }>;
  headlines: string[];
  videoScript: { hook: string; problem: string; proof: string; cta: string };
  ctaOptions: string[];
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const STARTER_PROMPTS = [
  "My Meta ROAS dropped from 3.2x to 1.8x after scaling budget. What should I check first?",
  "How many new ad creatives should I test per week on a $5,000/mo budget?",
  "How do I calculate my break-even ROAS and profitable target CPA?",
  "TikTok vs Meta Ads — which should a new skincare brand launch on first?",
];

export function AiToolsPage() {
  const [activeTab, setActiveTab] = useState<AiTab>("audit");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [cooldownSec, setCooldownSec] = useState(0);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setTimeout(() => setCooldownSec((prev) => Math.max(0, prev - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldownSec]);

  const parseAiResponse = async <T,>(res: Response, fallbackMsg: string): Promise<T> => {
    const raw = await res.text();
    let parsed: { error?: string } | T | null = null;
    try {
      parsed = raw ? (JSON.parse(raw) as { error?: string } | T) : null;
    } catch {
      parsed = null;
    }

    const rawLower = raw.toLowerCase();
    const errText =
      (parsed && typeof parsed === "object" && "error" in parsed && parsed.error) || raw || fallbackMsg;
    const isRateLimited =
      res.status === 429 ||
      rawLower.includes("rate exceeded") ||
      rawLower.includes("rate limit") ||
      rawLower.includes("too many requests") ||
      rawLower.includes("resource_exhausted");

    if (!res.ok) {
      if (isRateLimited) {
        const retryHeader = Number(res.headers.get("Retry-After"));
        const waitSec = Number.isFinite(retryHeader) && retryHeader > 0 ? Math.min(60, Math.ceil(retryHeader)) : 12;
        setCooldownSec(waitSec);
        throw new Error(`Too many requests right now. Please wait ${waitSec}s and try again.`);
      }
      throw new Error(typeof errText === "string" && errText.trim() ? errText.trim() : fallbackMsg);
    }

    if (!parsed) {
      throw new Error(fallbackMsg);
    }
    return parsed as T;
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  /* ---------------- TAB 1: AD AUDIT ---------------- */
  const [brandName, setBrandName] = useState("");
  const [auditPlatform, setAuditPlatform] = useState("Meta Ads");
  const [niche, setNiche] = useState("");
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [currentRoas, setCurrentRoas] = useState("");
  const [aov, setAov] = useState("");
  const [grossMargin, setGrossMargin] = useState("");
  const [challenge, setChallenge] = useState("");
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditError, setAuditError] = useState<string | null>(null);
  const [auditResult, setAuditResult] = useState<AdAuditResult | null>(null);

  const handleRunAudit = async (e: FormEvent) => {
    e.preventDefault();
    if (auditLoading || cooldownSec > 0) return;
    setAuditLoading(true);
    setAuditError(null);
    try {
      const res = await fetch("/api/ai/ad-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName,
          platform: auditPlatform,
          niche,
          monthlyBudget,
          currentRoas,
          aov,
          grossMargin,
          challenge,
        }),
      });
      const data = await parseAiResponse<AdAuditResult>(res, "Could not generate audit.");
      setAuditResult(data);
    } catch (err) {
      setAuditError(err instanceof Error ? err.message : "Failed to run audit.");
    } finally {
      setAuditLoading(false);
    }
  };

  const formatAuditForCopy = (r: AdAuditResult) =>
    [
      `AI Ad Audit (${auditPlatform}) — Health Score: ${r.healthScore}/100`,
      `Break-even Note: ${r.breakEvenNote}`,
      ``,
      `Summary: ${r.summary}`,
      ``,
      `Quick Wins:`,
      ...r.quickWins.map((w, i) => `${i + 1}. ${w}`),
      ``,
      `Creative Angles:`,
      ...r.creativeAngles.map((a, i) => `${i + 1}. ${a.title} [${a.format}] — "${a.hook}"`),
      ``,
      `30-Day Plan:`,
      ...r.thirtyDayPlan.map((p, i) => `${i + 1}. ${p}`),
    ].join("\n");

  /* ---------------- TAB 2: CREATIVE LAB ---------------- */
  const [product, setProduct] = useState("");
  const [audience, setAudience] = useState("");
  const [creativePlatform, setCreativePlatform] = useState("Meta Ads");
  const [goal, setGoal] = useState("Purchases / Conversions");
  const [tone, setTone] = useState("Direct & Punchy");
  const [offer, setOffer] = useState("");
  const [creativeLoading, setCreativeLoading] = useState(false);
  const [creativeError, setCreativeError] = useState<string | null>(null);
  const [creativeResult, setCreativeResult] = useState<CreativeBriefResult | null>(null);

  const handleGenerateCreative = async (e: FormEvent) => {
    e.preventDefault();
    if (creativeLoading || cooldownSec > 0) return;
    setCreativeLoading(true);
    setCreativeError(null);
    try {
      const res = await fetch("/api/ai/creative-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          audience,
          platform: creativePlatform,
          goal,
          tone,
          offer,
        }),
      });
      const data = await parseAiResponse<CreativeBriefResult>(res, "Could not generate creative brief.");
      setCreativeResult(data);
    } catch (err) {
      setCreativeError(err instanceof Error ? err.message : "Failed to generate ad pack.");
    } finally {
      setCreativeLoading(false);
    }
  };

  /* ---------------- TAB 3: STRATEGY CHAT ---------------- */
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const sendChatMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || chatLoading || cooldownSec > 0) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setChatInput("");
    setChatError(null);
    setChatLoading(true);

    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 40);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await parseAiResponse<{ reply?: string }>(res, "Could not get a reply.");
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", text: String(data.reply || "") },
      ]);
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 40);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : "Chat request failed.");
    } finally {
      setChatLoading(false);
    }
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendChatMessage(chatInput);
  };

  return (
    <main className="bg-intrax-grid py-8 sm:py-12 min-h-[calc(100vh-140px)]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
              <Sparkles className="w-3.5 h-3.5" />
              AI Growth Lab
            </span>
            <h1 className="font-display font-black uppercase text-2xl sm:text-4xl text-brand-ink leading-tight">
              AI Ad Audit, <span className="text-blue-gradient">Hooks &amp; Strategy</span>
            </h1>
            <p className="text-sm text-brand-body max-w-2xl">
              Generate instant unit-economics ad audits, scroll-stopping hooks &amp; UGC scripts,
              or ask paid media scaling questions across Meta, TikTok, Google, and Snapchat Ads.
            </p>
          </div>
          <Link
            href="/workspace"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-brand-accent text-xs font-display font-semibold uppercase tracking-wider text-brand-ink self-start md:self-auto"
          >
            Open Google Workspace →
          </Link>
        </div>

        {/* Tabs */}
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200">
          {(
            [
              { id: "audit", label: "Ad Account Audit", Icon: Target },
              { id: "creative", label: "Copy & Hook Lab", Icon: Wand2 },
              { id: "chat", label: "Strategy Assistant", Icon: MessageSquare },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                activeTab === id
                  ? "bg-white text-brand-accent shadow-sm"
                  : "text-brand-body hover:text-brand-ink"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* ---------------- AD ACCOUNT AUDIT ---------------- */}
        {activeTab === "audit" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={(e) => void handleRunAudit(e)}
              className="lg:col-span-5 glass-card rounded-3xl p-5 sm:p-6 space-y-3.5"
            >
              <h2 className="font-display font-bold text-lg text-brand-ink">Brand &amp; Metrics</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  Brand Name
                  <input
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g. GlowSkin Co."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </label>

                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  Primary Platform
                  <select
                    value={auditPlatform}
                    onChange={(e) => setAuditPlatform(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  >
                    <option>Meta Ads</option>
                    <option>TikTok Ads</option>
                    <option>Google Ads</option>
                    <option>Snapchat Ads</option>
                    <option>Multi-Platform</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
                Niche / Product
                <input
                  required
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="e.g. D2C Skincare / Vitamin C Serum"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  Monthly Ad Spend
                  <input
                    value={monthlyBudget}
                    onChange={(e) => setMonthlyBudget(e.target.value)}
                    placeholder="e.g. $5,000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </label>
                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  Current ROAS
                  <input
                    value={currentRoas}
                    onChange={(e) => setCurrentRoas(e.target.value)}
                    placeholder="e.g. 2.1x"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  AOV
                  <input
                    value={aov}
                    onChange={(e) => setAov(e.target.value)}
                    placeholder="e.g. $65"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </label>
                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  Gross Margin %
                  <input
                    value={grossMargin}
                    onChange={(e) => setGrossMargin(e.target.value)}
                    placeholder="e.g. 60%"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
                Main Challenge / Scaling Goal
                <textarea
                  rows={3}
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  placeholder="e.g. CPA spikes above $28 when scaling past $200/day..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                />
              </label>

              {auditError && (
                <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {auditError}
                </p>
              )}

              <button
                type="submit"
                disabled={auditLoading || cooldownSec > 0}
                className="w-full py-3 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {auditLoading
                  ? "Analyzing Account..."
                  : cooldownSec > 0
                  ? `Please wait ${cooldownSec}s...`
                  : "Generate AI Audit"}
              </button>
            </form>

            <div className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6">
              {auditLoading ? (
                <div className="space-y-3 py-6">
                  <div className="h-6 w-48 rounded-lg bg-slate-100 animate-pulse" />
                  <div className="h-16 rounded-2xl bg-slate-100 animate-pulse" />
                  <div className="h-28 rounded-2xl bg-slate-100 animate-pulse" />
                  <div className="h-28 rounded-2xl bg-slate-100 animate-pulse" />
                </div>
              ) : !auditResult ? (
                <div className="py-14 text-center space-y-2">
                  <Target className="w-8 h-8 text-brand-accent/70 mx-auto" />
                  <h3 className="font-display font-bold text-base text-brand-ink">
                    Ready to diagnose your ad account
                  </h3>
                  <p className="text-xs text-brand-muted max-w-sm mx-auto">
                    Fill in your niche and metrics to receive a tailored health score, break-even
                    ROAS breakdown, quick wins, creative angles, and a 30-day action plan.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                    <div>
                      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                        Audit Result · {auditPlatform}
                      </p>
                      <h3 className="font-display font-black text-2xl text-brand-ink tabular-nums">
                        Readiness Score: {auditResult.healthScore}/100
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => void copyText("audit", formatAuditForCopy(auditResult))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:border-brand-accent text-xs font-display font-semibold text-brand-ink self-start"
                    >
                      {copiedKey === "audit" ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedKey === "audit" ? "Copied" : "Copy Audit"}
                    </button>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-accent transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.max(0, auditResult.healthScore))}%` }}
                    />
                  </div>

                  <div className="rounded-2xl bg-blue-50/70 border border-blue-200/80 p-4 space-y-1">
                    <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                      Unit Economics Note
                    </p>
                    <p className="text-xs sm:text-sm text-brand-ink leading-relaxed">
                      {auditResult.breakEvenNote}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                      Diagnosis Summary
                    </h4>
                    <p className="text-sm text-brand-body leading-relaxed">{auditResult.summary}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                      Immediate Quick Wins
                    </h4>
                    <ul className="space-y-2">
                      {auditResult.quickWins.map((win, idx) => (
                        <li
                          key={idx}
                          className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs sm:text-sm text-brand-ink flex gap-2.5"
                        >
                          <span className="font-display font-bold text-brand-accent shrink-0">
                            {idx + 1}.
                          </span>
                          <span>{win}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                      Creative Angles to Test
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {auditResult.creativeAngles.map((angle, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display font-semibold text-sm text-brand-ink">
                              {angle.title}
                            </span>
                            <span className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-accent">
                              {angle.format}
                            </span>
                          </div>
                          <p className="text-xs text-brand-body">&ldquo;{angle.hook}&rdquo;</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                      30-Day Execution Plan
                    </h4>
                    <ol className="space-y-1.5 text-xs sm:text-sm text-brand-body list-decimal list-inside">
                      {auditResult.thirtyDayPlan.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ---------------- COPY & HOOK LAB ---------------- */}
        {activeTab === "creative" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={(e) => void handleGenerateCreative(e)}
              className="lg:col-span-5 glass-card rounded-3xl p-5 sm:p-6 space-y-3.5"
            >
              <h2 className="font-display font-bold text-lg text-brand-ink">Creative Brief</h2>

              <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
                Product or Service
                <textarea
                  required
                  rows={3}
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="e.g. Waterproof leather crossbody bag with RFID blocking pockets"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                />
              </label>

              <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
                Target Audience
                <input
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="e.g. Frequent travelers & remote workers aged 25-45"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  Platform
                  <select
                    value={creativePlatform}
                    onChange={(e) => setCreativePlatform(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  >
                    <option>Meta Ads</option>
                    <option>TikTok Ads</option>
                    <option>Google Search / PMax</option>
                    <option>Snapchat Ads</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
                  Tone
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  >
                    <option>Direct &amp; Punchy</option>
                    <option>Storytelling / UGC</option>
                    <option>Premium &amp; Minimal</option>
                    <option>Problem → Solution</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
                Campaign Goal
                <input
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g. Purchases / Conversions"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                />
              </label>

              <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
                Offer / Hook Detail
                <input
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                  placeholder="e.g. 20% off first order + Free Shipping"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                />
              </label>

              {creativeError && (
                <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {creativeError}
                </p>
              )}

              <button
                type="submit"
                disabled={creativeLoading || cooldownSec > 0}
                className="w-full py-3 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                <Wand2 className="w-4 h-4" />
                {creativeLoading
                  ? "Writing Ad Pack..."
                  : cooldownSec > 0
                  ? `Please wait ${cooldownSec}s...`
                  : "Generate Hooks & Copy"}
              </button>
            </form>

            <div className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6">
              {creativeLoading ? (
                <div className="space-y-3 py-6">
                  <div className="h-24 rounded-2xl bg-slate-100 animate-pulse" />
                  <div className="h-32 rounded-2xl bg-slate-100 animate-pulse" />
                  <div className="h-28 rounded-2xl bg-slate-100 animate-pulse" />
                </div>
              ) : !creativeResult ? (
                <div className="py-14 text-center space-y-2">
                  <Wand2 className="w-8 h-8 text-brand-accent/70 mx-auto" />
                  <h3 className="font-display font-bold text-base text-brand-ink">
                    Generate ready-to-test ad creatives
                  </h3>
                  <p className="text-xs text-brand-muted max-w-sm mx-auto">
                    Get 5 scroll-stopping hooks, 3 primary copy variations, 5 headlines, and a full
                    short-form UGC video script tailored to your platform.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                      5 Scroll-Stopping Hooks
                    </h3>
                    <div className="space-y-2">
                      {creativeResult.hooks.map((hook, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-start justify-between gap-3"
                        >
                          <p className="text-xs sm:text-sm text-brand-ink">
                            <span className="font-display font-bold text-brand-accent mr-1.5">
                              #{idx + 1}
                            </span>
                            {hook}
                          </p>
                          <button
                            type="button"
                            onClick={() => void copyText(`h-${idx}`, hook)}
                            aria-label="Copy hook"
                            className="p-1.5 rounded-lg hover:bg-white text-brand-muted hover:text-brand-accent shrink-0"
                          >
                            {copiedKey === `h-${idx}` ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                      Primary Ad Copy Variations
                    </h3>
                    <div className="space-y-2.5">
                      {creativeResult.primaryTexts.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                              {item.angle}
                            </span>
                            <button
                              type="button"
                              onClick={() => void copyText(`p-${idx}`, item.copy)}
                              className="inline-flex items-center gap-1 text-[11px] font-display font-semibold text-brand-muted hover:text-brand-accent"
                            >
                              {copiedKey === `p-${idx}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                              {copiedKey === `p-${idx}` ? "Copied" : "Copy"}
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm text-brand-body whitespace-pre-line leading-relaxed">
                            {item.copy}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                        Headlines
                      </h3>
                      <ul className="space-y-1.5">
                        {creativeResult.headlines.map((hl, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-sm text-brand-ink bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
                          >
                            {hl}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-ink">
                          UGC Video Script
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            void copyText(
                              "script",
                              `HOOK: ${creativeResult.videoScript.hook}\nPROBLEM: ${creativeResult.videoScript.problem}\nPROOF: ${creativeResult.videoScript.proof}\nCTA: ${creativeResult.videoScript.cta}`
                            )
                          }
                          className="text-[11px] font-display font-semibold text-brand-accent hover:underline"
                        >
                          {copiedKey === "script" ? "Copied ✓" : "Copy Script"}
                        </button>
                      </div>
                      <div className="rounded-xl bg-blue-50/60 border border-blue-200/80 p-3.5 space-y-2 text-xs text-brand-ink leading-relaxed">
                        <p>
                          <strong className="font-display uppercase text-brand-accent">Hook:</strong>{" "}
                          {creativeResult.videoScript.hook}
                        </p>
                        <p>
                          <strong className="font-display uppercase text-brand-accent">
                            Problem:
                          </strong>{" "}
                          {creativeResult.videoScript.problem}
                        </p>
                        <p>
                          <strong className="font-display uppercase text-brand-accent">
                            Proof:
                          </strong>{" "}
                          {creativeResult.videoScript.proof}
                        </p>
                        <p>
                          <strong className="font-display uppercase text-brand-accent">CTA:</strong>{" "}
                          {creativeResult.videoScript.cta}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ---------------- STRATEGY ASSISTANT CHAT ---------------- */}
        {activeTab === "chat" && (
          <div className="glass-card rounded-3xl overflow-hidden flex flex-col max-w-4xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-white/80">
              <div>
                <h2 className="font-display font-bold text-base text-brand-ink">
                  Performance Marketing Strategy Assistant
                </h2>
                <p className="text-xs text-brand-muted">
                  Ask in English or Roman Urdu about Meta, TikTok, Google, Snapchat Ads, or ROAS.
                </p>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setChatError(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:border-red-300 hover:text-red-600 text-xs font-display font-semibold text-brand-body shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            <div className="p-5 space-y-4 min-h-[340px] max-h-[500px] overflow-y-auto bg-slate-50/40">
              {messages.length === 0 ? (
                <div className="space-y-4 py-4">
                  <p className="text-xs font-display font-semibold uppercase tracking-wider text-brand-muted text-center">
                    Try a starter question
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {STARTER_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendChatMessage(q)}
                        className="text-left p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-brand-accent text-xs sm:text-sm text-brand-ink transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-1.5 ${
                        m.role === "user"
                          ? "bg-brand-accent text-white"
                          : "bg-white border border-slate-200 text-brand-ink"
                      }`}
                    >
                      <p className="whitespace-pre-line">{m.text}</p>
                      {m.role === "assistant" && (
                        <button
                          type="button"
                          onClick={() => void copyText(m.id, m.text)}
                          className="inline-flex items-center gap-1 text-[11px] font-display font-semibold text-brand-muted hover:text-brand-accent"
                        >
                          {copiedKey === m.id ? (
                            <Check className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          {copiedKey === m.id ? "Copied" : "Copy"}
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}

              {chatLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3 text-xs text-brand-muted flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-brand-accent border-t-transparent animate-spin" />
                    Thinking...
                  </div>
                </div>
              )}

              {chatError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
                  {chatError}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form
              onSubmit={handleChatSubmit}
              className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2.5"
            >
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about scaling Meta Ads, creative testing, or break-even ROAS..."
                className="flex-1 px-4 py-2.5 rounded-full border border-slate-200 bg-slate-50 text-sm text-brand-ink outline-none focus:border-brand-accent focus:bg-white"
              />
              <button
                type="submit"
                disabled={chatLoading || cooldownSec > 0 || !chatInput.trim()}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider disabled:opacity-50 shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                {cooldownSec > 0 ? `${cooldownSec}s` : "Send"}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
