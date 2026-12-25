import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { CERTIFICATE_CATEGORIES, type Certificate } from "@/src/data/siteData";
import { useCms } from "@/src/lib/cmsStore";
import { ShieldIcon } from "@/src/components/AnimatedIcons";
import { MediaGuard } from "@/src/components/MediaGuard";
import { RevealBounce, ScrollScale, useLoadMore } from "@/src/components/Motion";

export function CertificatesPage() {
  const { certificates } = useCms();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<Certificate | null>(null);

  const filtered =
    activeCategory === "All"
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  const { limit, hasMore, loadMore, sentinelRef } = useLoadMore(filtered.length, 12, 12);
  const visible = filtered.slice(0, limit);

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
              Verified Credentials
            </span>
            <h1 className="font-display font-black uppercase text-3xl sm:text-5xl text-brand-ink mt-3 leading-[1.04]">
              26+ Official <span className="text-blue-gradient">Certificates</span>
            </h1>
            <p className="text-brand-body text-sm sm:text-base mt-2.5 leading-relaxed">
              Verified certificates across Meta, TikTok, Google, Analytics, and Marketing Strategy.
              Filter by category or click any certificate to view full size.
            </p>
          </RevealBounce>

          <div className="flex flex-wrap gap-2 mb-7">
            {CERTIFICATE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full font-display text-xs font-semibold uppercase tracking-wider border transition-all ${
                  activeCategory === cat
                    ? "bg-brand-accent text-white border-brand-accent shadow-md"
                    : "bg-white/90 text-brand-body border-slate-200 hover:border-brand-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((cert, idx) => (
              <RevealBounce key={cert.title} delayMs={Math.min(idx % 12, 6) * 25}>
                <div
                  onClick={() => setSelected(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(cert);
                    }
                  }}
                  className="h-full glass-card rounded-2xl overflow-hidden bounce-card cursor-pointer group flex flex-col justify-between"
                >
                  <div className="aspect-[1.414/1] bg-slate-50 relative overflow-hidden media-guard">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <MediaGuard compact />
                    <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-brand-ink/85 backdrop-blur text-white text-[10px] font-display font-semibold uppercase tracking-wider">
                      {cert.badge}
                    </span>
                    <span className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm">
                      <ShieldIcon className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-display font-semibold uppercase tracking-widest text-brand-accent">
                        {cert.category}
                      </span>
                      <h2 className="font-display font-semibold text-base text-brand-ink mt-1 leading-snug">
                        {cert.title}
                      </h2>
                    </div>
                    <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-xs font-display font-semibold text-brand-muted">
                      <span className="truncate">{cert.issuer}</span>
                      <span className="text-brand-accent shrink-0 group-hover:translate-x-1 transition-transform">
                        View ↗
                      </span>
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
                Load More Certificates ({filtered.length - visible.length} remaining)
              </button>
            </div>
          )}
        </ScrollScale>
      </div>

      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-blue-200 p-5 sm:p-7 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-display font-semibold uppercase text-brand-accent">
                    {selected.badge}
                  </span>
                  <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-brand-ink mt-2">
                    {selected.title}
                  </h3>
                  <p className="text-xs text-brand-muted mt-0.5">{selected.issuer}</p>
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
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 relative media-guard">
                <img
                  src={selected.image}
                  alt={selected.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[65vh] object-contain mx-auto"
                />
                <MediaGuard />
              </div>
              <p className="text-sm text-brand-body">{selected.description}</p>
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}
