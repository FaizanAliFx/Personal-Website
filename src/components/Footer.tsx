import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/src/data/siteData";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";
import {
  Facebook3D,
  Google3D,
  GoogleAds3D,
  Instagram3D,
  MetaAds3D,
  Shopify3D,
  TikTok3D,
  YouTube3D,
} from "@/src/components/PlatformIcons";

interface PlatformBadge {
  label: string;
  left: string;
  rotate: string;
  delay: string;
  icon: ReactNode;
}

const PLATFORM_BADGES: PlatformBadge[] = [
  {
    label: "Meta Ads",
    left: "6%",
    rotate: "-7deg",
    delay: "0s",
    icon: <MetaAds3D className="w-8 h-8 sm:w-11 sm:h-11" />,
  },
  {
    label: "Google Ads",
    left: "19%",
    rotate: "6deg",
    delay: "0.3s",
    icon: <GoogleAds3D className="w-8 h-8 sm:w-10 sm:h-10" />,
  },
  {
    label: "Google",
    left: "31%",
    rotate: "-5deg",
    delay: "0.6s",
    icon: <Google3D className="w-8 h-8 sm:w-10 sm:h-10" />,
  },
  {
    label: "YouTube",
    left: "44%",
    rotate: "4deg",
    delay: "0.9s",
    icon: <YouTube3D className="w-8 h-8 sm:w-11 sm:h-11" />,
  },
  {
    label: "TikTok",
    left: "56%",
    rotate: "-5deg",
    delay: "0.45s",
    icon: <TikTok3D className="w-8 h-8 sm:w-10 sm:h-10" />,
  },
  {
    label: "Instagram",
    left: "69%",
    rotate: "5deg",
    delay: "1.1s",
    icon: <Instagram3D className="w-8 h-8 sm:w-10 sm:h-10" />,
  },
  {
    label: "Facebook",
    left: "82%",
    rotate: "-6deg",
    delay: "0.75s",
    icon: <Facebook3D className="w-8 h-8 sm:w-10 sm:h-10" />,
  },
  {
    label: "Shopify",
    left: "94%",
    rotate: "6deg",
    delay: "1.35s",
    icon: <Shopify3D className="w-8 h-8 sm:w-10 sm:h-10" />,
  },
];

export function Footer() {
  const { profile } = useCms();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white pt-3 sm:pt-4">
      <div className="bg-gradient-to-b from-[#F4F8FF] to-white rounded-t-[28px] sm:rounded-t-[36px] overflow-hidden">
        {/* Top Columns */}
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-6 sm:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {/* Brand statement */}
            <div className="md:col-span-4 space-y-2.5">
              <p className="font-display font-semibold text-lg sm:text-xl text-brand-ink leading-snug tracking-tight max-w-xs">
                {profile.name} helps e-commerce brands scale profitably with paid ads &amp; creative
                strategy every day.
              </p>
              <p className="text-xs sm:text-sm text-brand-muted">
                {profile.location} · {profile.experienceYears} years hands-on experience
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2 space-y-2.5">
              <p className="font-display text-xs font-bold text-brand-accent uppercase tracking-wider">
                Navigation
              </p>
              <div className="flex flex-col gap-1.5 text-sm text-brand-body">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-brand-accent transition-colors w-fit"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Tools & Explore */}
            <div className="md:col-span-3 space-y-2.5">
              <p className="font-display text-xs font-bold text-brand-accent uppercase tracking-wider">
                Explore &amp; Tools
              </p>
              <div className="flex flex-col gap-1.5 text-sm text-brand-body">
                <Link
                  href="/ai-tools"
                  className="hover:text-brand-accent transition-colors w-fit"
                >
                  AI Growth Lab
                </Link>
                <Link
                  href="/workspace"
                  className="hover:text-brand-accent transition-colors w-fit"
                >
                  Google Workspace Hub
                </Link>
                <Link
                  href="/workspace?tab=gmail"
                  className="hover:text-brand-accent transition-colors w-fit"
                >
                  Gmail Inbox
                </Link>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-accent transition-colors w-fit"
                >
                  LinkedIn /in/faizanalifx
                </a>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-accent transition-colors w-fit"
                >
                  Instagram @faizanalifx
                </a>
              </div>
            </div>

            {/* Bold Action Callouts */}
            <div className="md:col-span-3 flex flex-col gap-4">
              <Link href="/contact" className="group flex flex-col gap-0.5">
                <span className="inline-flex items-center gap-2 font-display font-bold text-xl sm:text-2xl text-brand-accent tracking-tight">
                  Start scaling
                  <span className="w-7 h-7 rounded-full bg-brand-accent text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </span>
                <span className="text-xs text-brand-muted">
                  1-on-1 paid media &amp; creative consulting
                </span>
              </Link>

              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-0.5"
              >
                <span className="inline-flex items-center gap-2 font-display font-bold text-xl sm:text-2xl text-brand-ink tracking-tight">
                  Talk to me
                  <span className="w-7 h-7 rounded-full bg-brand-ink text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-brand-accent">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </span>
                <span className="text-xs text-brand-muted">
                  {profile.phone} on WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Giant Display Wordmark + Borderless Floating 3D Logos */}
        <div className="relative pt-8 sm:pt-12 px-2 sm:px-6 overflow-hidden select-none">
          <div className="relative max-w-5xl mx-auto h-9 sm:h-12 mb-[-14px] sm:mb-[-22px] z-10">
            {PLATFORM_BADGES.map((badge) => (
              <span
                key={badge.label}
                title={badge.label}
                style={{
                  left: badge.left,
                  transform: `translateX(-50%) rotate(${badge.rotate})`,
                  animationDelay: badge.delay,
                }}
                className="tc-float-3d absolute top-0 flex items-center justify-center"
              >
                {badge.icon}
              </span>
            ))}
          </div>

          {/* Clipped Giant Wordmark */}
          <div className="text-center leading-[0.76] tracking-[-0.055em] font-display font-black uppercase overflow-hidden translate-y-[14%]">
            <span className="text-[14vw] sm:text-[13.5vw] lg:text-[148px] text-brand-ink whitespace-nowrap">
              FAIZAN <span className="text-brand-accent">ALI</span>
            </span>
          </div>
        </div>
      </div>

      {/* Slim Copyright Bar */}
      <div className="bg-[#F4F8FF] max-w-full px-4 sm:px-8 py-3">
        <div className="max-w-container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-muted">
          <span>© Copyright 2026, {profile.name}. All rights reserved.</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-brand-accent transition-colors font-medium"
            >
              Back to top
            </button>
            <a href={`mailto:${profile.email}`} className="hover:text-brand-accent transition-colors">
              {profile.email}
            </a>
            <Link href="/ai-tools" className="hover:text-brand-accent transition-colors">
              AI Growth Lab
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
