import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/src/data/siteData";
import { Link, usePathname } from "@/src/lib/router";

const prefetchedRoutes = new Set<string>();
function prefetchRoute(href: string) {
  if (prefetchedRoutes.has(href)) return;
  prefetchedRoutes.add(href);
  if (href === "/portfolio") import("@/src/pages/PortfolioPage").catch(() => {});
  else if (href === "/case-studies") import("@/src/pages/CaseStudiesPage").catch(() => {});
  else if (href === "/certificates") import("@/src/pages/CertificatesPage").catch(() => {});
  else if (href === "/about") import("@/src/pages/AboutPage").catch(() => {});
  else if (href === "/contact") import("@/src/pages/ContactPage").catch(() => {});
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "glass-nav-scrolled" : "glass-nav"
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-3 transition-all duration-300 ${
            scrolled ? "h-14 sm:h-16" : "h-16 sm:h-[72px]"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-display font-bold text-xs sm:text-sm text-brand-ink shadow-sm">
              F<span className="text-blue-gradient">A</span>
            </span>
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-brand-ink whitespace-nowrap">
              Faizan<span className="text-blue-gradient">Ali</span>
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => prefetchRoute(item.href)}
                  onTouchStart={() => prefetchRoute(item.href)}
                  className={`relative py-1.5 whitespace-nowrap font-display text-[12px] xl:text-[13px] font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? "text-brand-accent"
                      : "text-brand-ink hover:text-brand-accent"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-brand-accent transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/contact"
              onMouseEnter={() => prefetchRoute("/contact")}
              onTouchStart={() => prefetchRoute("/contact")}
              className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
            >
              Get In Touch
            </Link>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-9 h-9 rounded-xl bg-brand-accent text-white flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-2 shadow-xl">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3.5 py-2.5 rounded-xl font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-blue-50 text-brand-accent"
                    : "text-brand-ink hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 flex border-t border-slate-100">
            <Link
              href="/contact"
              className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
