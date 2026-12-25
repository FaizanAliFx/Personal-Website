import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { CaseStudy } from "@/src/data/caseStudies";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";
import { MediaGuard } from "@/src/components/MediaGuard";
import { RevealBounce, ScrollScale, useLoadMore } from "@/src/components/Motion";

export function CaseStudiesPage() {
  const { allCaseStudies } = useCms();
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const { limit, hasMore, loadMore, sentinelRef } = useLoadMore(allCaseStudies.length, 12, 12);
  const visible = allCaseStudies.slice(0, limit);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <main className="bg-intrax-grid py-10 sm:py-14">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <RevealBounce className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Selected Work
            </span>
            <h1 className="font-display font-black uppercase text-3xl sm:text-5xl text-brand-ink mt-3 leading-[1.04]">
              My <span className="text-blue-gradient">Case Studies</span>
            </h1>
            <p className="text-brand-body text-sm sm:text-base mt-2.5 leading-relaxed">
              Click any case study or Meta Ads &amp; Shopify screenshot below to view the full
              breakdown and proof.
            </p>
          </RevealBounce>

          <div className="flex flex-wrap gap-2 mb-7">
            <span className="px-5 py-2 rounded-full font-display text-xs font-semibold uppercase tracking-wider border bg-brand-accent text-white border-brand-accent shadow-md">
              All Case Studies
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visible.map((cs, idx) => (
              <RevealBounce key={cs.id} delayMs={Math.min(idx % 12, 6) * 25}>
                <div
                  onClick={() => setSelected(cs)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(cs);
                    }
                  }}
                  className="h-full glass-card rounded-2xl overflow-hidden bounce-card cursor-pointer flex flex-col justify-between"
                >
                  <div className="h-48 bg-slate-100 relative overflow-hidden media-guard">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <MediaGuard compact />
                    <span className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full bg-brand-ink/85 backdrop-blur text-white text-[10px] font-display font-semibold uppercase tracking-wider">
                      {cs.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        {cs.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-display font-bold uppercase text-brand-accent"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="font-display font-semibold uppercase text-lg sm:text-xl text-brand-ink">
                        {cs.title}
                      </h2>
                      <p className="text-sm text-brand-body mt-1.5 leading-relaxed">{cs.summary}</p>
                    </div>
                    <div className="pt-3.5 border-t border-slate-200/80 flex gap-8">
                      {cs.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="font-display font-semibold text-lg sm:text-xl text-brand-ink tabular-nums">
                            {metric.value}
                          </div>
                          <div className="text-xs font-semibold text-brand-muted">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealBounce>
            ))}
          </div>

          {hasMore && (
            <div ref={sentinelRef} className="mt-8 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={loadMore}
                className="px-6 py-2.5 rounded-full bg-white/95 border border-slate-200 hover:border-brand-accent font-display text-xs font-semibold uppercase tracking-wider text-brand-ink transition-all shadow-sm"
              >
                Load More Case Studies ({allCaseStudies.length - visible.length} remaining)
              </button>
            </div>
          )}
        </ScrollScale>
      </div>

      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl border border-blue-200 p-6 sm:p-8 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-display font-bold uppercase text-brand-accent">
                    {selected.category}
                  </span>
                  <h3 className="font-display font-black uppercase text-2xl sm:text-3xl text-brand-ink mt-2">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-brand-body text-sm sm:text-base">{selected.summary}</p>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 relative media-guard">
                <img
                  src={selected.image}
                  alt={selected.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-72 object-contain mx-auto"
                />
                <MediaGuard />
              </div>
              <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-200">
                {selected.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display font-black text-2xl text-brand-ink tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-xs font-semibold text-brand-muted">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-sm text-brand-body">
                <div>
                  <h4 className="font-display font-extrabold uppercase text-xs tracking-wider text-brand-accent">
                    The Problem
                  </h4>
                  <p className="mt-1">{selected.problem}</p>
                </div>
                <div>
                  <h4 className="font-display font-extrabold uppercase text-xs tracking-wider text-brand-accent">
                    Strategy
                  </h4>
                  <p className="mt-1">{selected.strategy}</p>
                </div>
                <div>
                  <h4 className="font-display font-extrabold uppercase text-xs tracking-wider text-brand-accent">
                    Creative
                  </h4>
                  <p className="mt-1">{selected.creative}</p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-personal-primary font-display text-xs font-extrabold uppercase tracking-wider"
                >
                  Work With Me →
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}
