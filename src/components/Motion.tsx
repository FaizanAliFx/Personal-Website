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
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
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

/**
 * Pure GPU IntersectionObserver scroll reveal — zero scroll listeners,
 * zero getBoundingClientRect() layout thrashing, silky 60fps on 3G/4G phones.
 */
export function ScrollScale({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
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
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: "60px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scroll-scale-item ${visible ? "is-in" : ""} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Defers mounting heavy below-the-fold sections & their images until the user
 * scrolls close (rootMargin 420px), slashing initial DOM work & 3G/4G bandwidth.
 */
export function LazySection({
  children,
  minHeight = 280,
  id,
  className = "",
}: {
  children: React.ReactNode;
  minHeight?: number;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(() => {
    if (typeof window === "undefined") return true;
    return typeof IntersectionObserver === "undefined";
  });

  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "420px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={mounted ? undefined : { minHeight }}
    >
      {mounted ? children : null}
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
