import { NAV_LINKS } from "@/src/data/siteData";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";
import { RevealBounce } from "./Motion";

export function Footer() {
  const { profile } = useCms();

  return (
    <footer className="bg-[#F8FAFC]">
      <RevealBounce className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-slate-200">
          <div className="md:col-span-5 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-display font-bold text-xs text-brand-ink shadow-sm">
                F<span className="text-blue-gradient">A</span>
              </span>
              <span className="font-display font-bold text-lg text-brand-ink">
                Faizan<span className="text-blue-gradient">Ali</span>
              </span>
            </div>
            <p className="text-sm text-brand-body max-w-sm leading-relaxed">
              {profile.role}. {profile.experienceYears} years of hands-on paid media &amp; creative
              strategy across Meta, TikTok, Google &amp; Snapchat Ads.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-brand-ink">
              Navigation
            </p>
            <div className="flex flex-col gap-1.5 text-sm text-brand-body">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-brand-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-brand-ink">
              Direct Contact
            </p>
            <div className="flex flex-col gap-1.5 text-sm text-brand-body">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-accent"
              >
                WhatsApp: {profile.phone}
              </a>
              <a href={`mailto:${profile.email}`} className="hover:text-brand-accent">
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-accent"
              >
                LinkedIn /in/faizanalifx
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-accent"
              >
                Instagram @faizanalifx
              </a>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-muted">
          <span>© 2026 {profile.name} · Personal Portfolio</span>
          <span>
            {profile.location} · {profile.role}
          </span>
        </div>
      </RevealBounce>
    </footer>
  );
}
