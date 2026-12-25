import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { WORK_DISPLAY_TITLES, WORK_GROUPS } from "@/src/data/workGroups";
import { useCms } from "@/src/lib/cmsStore";
import { MediaGuard } from "@/src/components/MediaGuard";
import { RevealBounce, ScrollScale, useLoadMore } from "@/src/components/Motion";

interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export function PortfolioPage() {
  const { portfolioBrands } = useCms();
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  const items = useMemo<PortfolioItem[]>(() => {
    const brandItems = portfolioBrands.map((b) => ({
      id: `brand-${b.id}`,
      title: b.name,
      subtitle: b.description,
      image: b.image,
    }));
    const workItems = WORK_GROUPS.flatMap((g) => {
      const displayTitle = WORK_DISPLAY_TITLES[g.id] ?? g.title.replace(/\s*\(\d+\)\s*/g, "");
      return g.images.map((img, i) => ({
        id: `${g.id}-${i}`,
        title: displayTitle,
        subtitle: g.category,
        image: img,
      }));
    });
    return [...brandItems, ...workItems];
  }, [portfolioBrands]);

  const { limit, hasMore, loadMore, sentinelRef } = useLoadMore(items.length, 12, 12);
  const visible = items.slice(0, limit);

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
              Selected Portfolio
            </span>
            <h1 className="font-display font-black uppercase text-3xl sm:text-5xl text-brand-ink mt-3 leading-[1.04]">
              My Brand <span className="text-blue-gradient">Portfolio</span>
            </h1>
            <p className="text-brand-body text-sm sm:text-base mt-2.5 leading-relaxed">
              Real e-commerce ad account results, creative performance, and brand scaling
              snapshots.
            </p>
          </RevealBounce>

          <div className="flex flex-wrap gap-2 mb-7">
            <span className="px-5 py-2 rounded-full font-display text-xs font-semibold uppercase tracking-wider border bg-brand-accent text-white border-brand-accent shadow-md">
              All Brands
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((item, idx) => (
              <RevealBounce key={item.id} delayMs={Math.min(idx % 12, 6) * 25}>
                <div
                  onClick={() => setSelected(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(item);
                    }
                  }}
                  className="h-full glass-card rounded-2xl overflow-hidden bounce-card cursor-pointer flex flex-col justify-between group"
                >
                  <div className="aspect-[16/10] bg-slate-50 relative overflow-hidden media-guard">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <MediaGuard compact />
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-display font-semibold text-sm sm:text-base text-brand-ink truncate">
                        {item.title}
                      </h2>
                      <p className="text-xs text-brand-muted truncate mt-0.5">{item.subtitle}</p>
                    </div>
                    <span className="text-brand-accent text-sm font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
                      ↗
                    </span>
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
                Load More Brands ({items.length - visible.length} remaining)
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
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-blue-200 p-5 sm:p-7 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-display font-semibold uppercase text-brand-accent">
                    {selected.subtitle}
                  </span>
                  <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-brand-ink mt-2">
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
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 relative media-guard">
                <img
                  src={selected.image}
                  alt={selected.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[70vh] object-contain mx-auto"
                />
                <MediaGuard />
              </div>
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}
