import { type FormEvent, useEffect, useState } from "react";
import { useCms } from "@/src/lib/cmsStore";
import { Link, useSearchParams } from "@/src/lib/router";
import { RevealBounce, ScrollScale } from "@/src/components/Motion";
import { INQUIRY_LIMITS, saveInquiryToFirestore } from "@/src/lib/firestore";

export function ContactPage() {
  const { profile, packages, addInquiry } = useCms();
  const params = useSearchParams();
  const initialPkg = params.get("package") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(initialPkg);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialPkg) setSelectedPackage(initialPkg);
  }, [initialPkg]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);
    const trimmed = {
      name: name.trim(),
      email: email.trim(),
      storeUrl: storeUrl.trim(),
      selectedPackage,
      message: message.trim(),
    };
    try {
      await saveInquiryToFirestore(trimmed);
      addInquiry(trimmed);
      setStatus("sent");
      setName("");
      setEmail("");
      setStoreUrl("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Could not submit your inquiry right now. Please try again or reach out on WhatsApp.");
    }
  }

  return (
    <main className="bg-intrax-grid py-10 sm:py-14">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <RevealBounce className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Direct Contact
              </span>
              <h1 className="font-display font-black uppercase text-3xl sm:text-5xl text-brand-ink leading-[1.04]">
                Work Directly <span className="text-blue-gradient">With Me</span>
              </h1>
              <p className="text-brand-body text-sm sm:text-base leading-relaxed">
                Share your store URL, monthly ad spend, and target goals. Direct 1-on-1 reply within
                24 hours.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card rounded-2xl p-4 flex items-center justify-between bounce-card group"
                >
                  <div>
                    <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
                      WhatsApp Direct
                    </div>
                    <div className="font-display font-semibold text-sm sm:text-base text-brand-ink mt-0.5">
                      {profile.phone}
                    </div>
                  </div>
                  <span className="text-brand-accent font-semibold group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between bounce-card group"
                >
                  <div>
                    <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
                      Email
                    </div>
                    <div className="font-display font-semibold text-sm sm:text-base text-brand-ink mt-0.5 break-all">
                      {profile.email}
                    </div>
                  </div>
                  <span className="text-brand-accent font-semibold group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </a>

                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card rounded-2xl p-4 flex items-center justify-between bounce-card group"
                >
                  <div>
                    <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
                      Instagram
                    </div>
                    <div className="font-display font-semibold text-sm sm:text-base text-brand-ink mt-0.5">
                      @faizanalifx
                    </div>
                  </div>
                  <span className="text-brand-accent font-semibold group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card rounded-2xl p-4 flex items-center justify-between bounce-card group"
                >
                  <div>
                    <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
                      LinkedIn
                    </div>
                    <div className="font-display font-semibold text-sm sm:text-base text-brand-ink mt-0.5">
                      /in/faizanalifx
                    </div>
                  </div>
                  <span className="text-brand-accent font-semibold group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </a>

                <Link
                  href="/workspace?tab=sheets"
                  className="glass-card rounded-2xl p-4 flex items-center justify-between bounce-card group border border-blue-200/80 bg-blue-50/40"
                >
                  <div>
                    <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-accent">
                      Google Workspace
                    </div>
                    <div className="font-display font-semibold text-sm sm:text-base text-brand-ink mt-0.5">
                      Open Google Sheets &amp; Workspace Hub
                    </div>
                  </div>
                  <span className="text-brand-accent font-semibold group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>

                <Link
                  href="/ai-tools"
                  className="glass-card rounded-2xl p-4 flex items-center justify-between bounce-card group border border-slate-200 bg-white"
                >
                  <div>
                    <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-accent">
                      AI Growth Lab
                    </div>
                    <div className="font-display font-semibold text-sm sm:text-base text-brand-ink mt-0.5">
                      Run Instant AI Ad Audit &amp; Hook Lab
                    </div>
                  </div>
                  <span className="text-brand-accent font-semibold group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>
              </div>
            </RevealBounce>

            <RevealBounce delayMs={90} className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-display font-bold uppercase tracking-wider text-brand-ink">
                    Full Name
                  </label>
                  <input
                    required
                    maxLength={INQUIRY_LIMITS.nameMax}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-display font-bold uppercase tracking-wider text-brand-ink">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold uppercase tracking-wider text-brand-ink">
                      Store / Website
                    </label>
                    <input
                      value={storeUrl}
                      onChange={(e) => setStoreUrl(e.target.value)}
                      placeholder="https://yourstore.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold uppercase tracking-wider text-brand-ink">
                      Package
                    </label>
                    <select
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                    >
                      <option value="">Select a package</option>
                      {packages.map((p) => (
                        <option key={p.name} value={p.name}>
                          {p.name} Package
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-display font-bold uppercase tracking-wider text-brand-ink">
                    Ad Budget, Margin &amp; Goal
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share monthly ad budget, current ROAS/CPA, gross margin %, and scaling goal..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3.5 rounded-full btn-personal-primary font-display text-xs sm:text-sm font-semibold uppercase tracking-wider disabled:opacity-60"
                >
                  {status === "sending"
                    ? "Sending..."
                    : status === "sent"
                    ? "Inquiry Received ✓"
                    : "Send Project Inquiry →"}
                </button>

                {status === "sent" && (
                  <p className="text-xs text-emerald-700 font-semibold text-center">
                    Thank you! Your inquiry has been saved. You can also message directly on
                    WhatsApp ({profile.phone}).
                  </p>
                )}
                {status === "error" && errorMsg && (
                  <p className="text-xs text-red-700 font-semibold text-center">{errorMsg}</p>
                )}
              </form>
            </RevealBounce>
          </div>
        </ScrollScale>
      </div>
    </main>
  );
}
