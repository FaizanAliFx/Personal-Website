import React, { useEffect, useRef, useState } from "react";

export function RevealBounce({
  children,
  className = "",
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-bounce ${visible ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollScale({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let raf: number | null = null;
    let inView = false;

    const update = () => {
      if (!el) {
        raf = null;
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = 0.94 * vh;
      const progress = Math.min(Math.max((start - rect.top) / Math.max(start - 0.42 * vh, 1), 0), 1);
      el.style.transform = `translate3d(0, ${((1 - progress) * 28).toFixed(2)}px, 0) scale(${(
        0.955 +
        0.045 * progress
      ).toFixed(4)})`;
      el.style.opacity = (0.32 + 0.68 * progress).toFixed(3);
      raf = null;
    };

    const schedule = () => {
      if (inView && raf === null) {
        raf = window.requestAnimationFrame(update);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        inView = entry.isIntersecting;
        if (inView && raf === null) {
          raf = window.requestAnimationFrame(update);
        }
      },
      { rootMargin: "80px 0px 80px 0px", threshold: 0 }
    );

    observer.observe(el);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf !== null) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export function useLoadMore(total: number, initial = 12, step = 12) {
  const [limit, setLimit] = useState(initial);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLimit(initial);
  }, [total, initial]);

  useEffect(() => {
    if (limit >= total) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLimit((prev) => Math.min(total, prev + step));
        }
      },
      { rootMargin: "360px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [limit, total, step]);

  return {
    limit,
    hasMore: limit < total,
    loadMore: () => setLimit((prev) => Math.min(total, prev + step)),
    sentinelRef,
  };
}
