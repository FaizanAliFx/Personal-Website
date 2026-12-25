import { Award, Instagram } from "lucide-react";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";
import { BarsIcon, RocketIcon, ShieldIcon, SpinIcon } from "@/src/components/AnimatedIcons";
import { RevealBounce, ScrollScale } from "@/src/components/Motion";

const SKILLS = [
  "Meta Ads",
  "TikTok Ads",
  "Google Ads",
  "Snapchat Ads",
  "Creative Strategy",
  "Hooks & Angles",
  "Unit Economics (CAC / LTV)",
  "Funnel Mapping",
  "Pixel / CAPI & GA4",
  "Conversion Optimization",
];

const TIMELINE = [
  {
    kicker: "Foundation",
    title: "Marketing Degree — South Asia University, Lahore",
    desc: "Built my academic foundation in consumer psychology, brand positioning, and quantitative marketing analytics.",
  },
  {
    kicker: "8 Years Hands-On",
    title: "Performance Marketer & Media Buyer",
    desc: "Managed real ad budgets across Meta, TikTok, Google, and Snapchat Ads for local Pakistani, UAE, UK, and US e-commerce brands.",
  },
  {
    kicker: "Creative & Unit Economics",
    title: "Creative Strategist & Growth Partner",
    desc: "Combined scroll-stopping ad hooks and creative briefs with contribution-profit math (margin, AOV, CAC, ROAS).",
  },
  {
    kicker: "26+ Credentials",
    title: "Certified Across Core Platforms & AI",
    desc: "Earned official certifications across Meta, TikTok, Google Gemini AI, Google Ads, and Marketing Analytics.",
  },
];

const ACHIEVEMENTS = [
  {
    Icon: SpinIcon,
    title: "8+ Years Paid Media",
    desc: "Hands-on campaign execution across Meta, TikTok, Google, and Snapchat.",
  },
  {
    Icon: BarsIcon,
    title: "Multi-Market Scaling",
    desc: "Scaled e-commerce stores across Pakistan, UAE, UK, and US markets.",
  },
  {
    Icon: ShieldIcon,
    title: "26+ Official Certificates",
    desc: "Verified credentials across Meta, TikTok, Google Gemini AI, and Analytics.",
  },
  {
    Icon: RocketIcon,
    title: "Profit-Grounded Strategy",
    desc: "Every creative & targeting call tied to CAC, AOV, and net profit.",
  },
];

export function AboutPage() {
  const { profile, portfolioBrands, allCaseStudies, certificates } = useCms();

  return (
    <main className="bg-intrax-grid py-10 sm:py-14 space-y-12 sm:space-y-16">
      {/* PROFILE & STORY */}
      <section className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <RevealBounce className="lg:col-span-5">
              <div className="relative rounded-3xl glass-card p-6 sm:p-8 flex flex-col items-center justify-end shadow-xl -rotate-1 hover:rotate-0 transition-transform duration-500 overflow-hidden">
                <div className="w-full max-w-[340px] mx-auto">
                  <img
                    src="/images/faizan-profile.webp"
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain drop-shadow-xl"
                  />
                </div>
                <div className="relative z-10 text-center space-y-2.5 pt-4">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-blue-200 font-display font-semibold text-xs uppercase tracking-widest text-brand-ink shadow-sm">
                    <ShieldIcon className="w-4 h-4" />
                    {profile.name} · @faizanalifx
                  </span>
                  <p className="text-xs text-brand-body max-w-[260px] mx-auto">
                    “Turning Attention Into Revenue” · Paid Ads · eCom · Creative Strategist
                  </p>
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-accent text-white font-display text-[11px] font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    Follow @faizanalifx ↗
                  </a>
                </div>
              </div>
            </RevealBounce>

            <div className="lg:col-span-7 space-y-6">
              <RevealBounce>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  About {profile.name}
                </span>
                <h1 className="font-display font-black uppercase text-3xl sm:text-5xl text-brand-ink mt-3 leading-[1.04]">
                  My Story &amp; <span className="text-blue-gradient">Achievements</span>
                </h1>
                <p className="text-brand-body text-sm sm:text-base leading-relaxed mt-3">
                  My journey started with a Marketing degree from South Asia University, Lahore, and
                  evolved over {profile.experienceYears} years of managing live e-commerce ad
                  budgets. I learned early that clicks and vanity CTR mean nothing if contribution
                  profit is negative — so I built my workflow around unit economics (gross margin,
                  AOV, CAC, LTV) paired with high-velocity creative strategy.
                </p>
                <p className="text-brand-body text-sm sm:text-base leading-relaxed mt-2.5">
                  From scaling local Pakistani brands like AlkaramHome, SapphireHome, and SoleGlam
                  to working with international DTC stores across the UAE, UK, and US, every
                  campaign I run is focused on turning attention into measurable revenue.
                </p>
              </RevealBounce>

              <RevealBounce delayMs={80}>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-xl glass-card text-xs font-display font-semibold uppercase tracking-wide text-brand-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </RevealBounce>

              <div className="relative pl-6 border-l-2 border-blue-300 space-y-4 pt-1">
                {TIMELINE.map((item, idx) => (
                  <RevealBounce key={item.kicker} delayMs={idx * 70}>
                    <div className="relative glass-card rounded-2xl p-4 sm:p-5 bounce-card">
                      <span className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-brand-accent border-2 border-white shadow" />
                      <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-brand-accent">
                        {item.kicker}
                      </span>
                      <h2 className="font-display font-semibold text-base sm:text-lg text-brand-ink mt-0.5">
                        {item.title}
                      </h2>
                      <p className="text-sm text-brand-body mt-1">{item.desc}</p>
                    </div>
                  </RevealBounce>
                ))}
              </div>
            </div>
          </div>
        </ScrollScale>
      </section>

      {/* CORE ACHIEVEMENTS */}
      <section className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <RevealBounce className="text-center max-w-2xl mx-auto mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
              <Award className="w-3.5 h-3.5" />
              Key Milestones
            </span>
            <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl text-brand-ink mt-2">
              Core <span className="text-blue-gradient">Achievements</span>
            </h2>
          </RevealBounce>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((item, idx) => (
              <RevealBounce key={item.title} delayMs={idx * 65}>
                <div className="h-full glass-card rounded-2xl p-5 bounce-card flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                    <item.Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-body leading-relaxed">{item.desc}</p>
                </div>
              </RevealBounce>
            ))}
          </div>
        </ScrollScale>
      </section>

      {/* BRAND PORTFOLIO PREVIEW */}
      <section className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Selected Work
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-brand-ink mt-1">
                Brand <span className="text-blue-gradient">Portfolio</span>
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider self-start sm:self-auto"
            >
              View All Portfolio →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {portfolioBrands.slice(0, 3).map((b, idx) => (
              <RevealBounce key={b.id} delayMs={idx * 60}>
                <Link
                  href="/portfolio"
                  className="h-full glass-card rounded-2xl overflow-hidden bounce-card flex flex-col justify-between group"
                >
                  <div className="aspect-[16/10] bg-slate-50 overflow-hidden">
                    <img
                      src={b.image}
                      alt={b.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-sm sm:text-base text-brand-ink truncate">
                        {b.name}
                      </h3>
                      <p className="text-xs text-brand-muted truncate">{b.description}</p>
                    </div>
                    <span className="text-brand-accent font-semibold shrink-0">↗</span>
                  </div>
                </Link>
              </RevealBounce>
            ))}
          </div>
        </ScrollScale>
      </section>

      {/* CASE STUDIES PREVIEW */}
      <section className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Verified Results
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-brand-ink mt-1">
                Real-Time <span className="text-blue-gradient">Case Studies</span>
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider self-start sm:self-auto"
            >
              View All Case Studies →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {allCaseStudies.slice(0, 3).map((cs, idx) => (
              <RevealBounce key={cs.id} delayMs={idx * 60}>
                <Link
                  href="/case-studies"
                  className="h-full glass-card rounded-2xl overflow-hidden bounce-card flex flex-col justify-between group"
                >
                  <div className="aspect-[16/10] bg-slate-50 overflow-hidden">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-sm sm:text-base text-brand-ink truncate">
                        {cs.title}
                      </h3>
                      <p className="text-xs text-brand-muted truncate">{cs.category}</p>
                    </div>
                    {cs.metrics[0]?.value && (
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-accent text-white text-[10px] font-display font-semibold uppercase shrink-0">
                        {cs.metrics[0].value}
                      </span>
                    )}
                  </div>
                </Link>
              </RevealBounce>
            ))}
          </div>
        </ScrollScale>
      </section>

      {/* CERTIFICATES PREVIEW */}
      <section className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Verified Credentials
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-brand-ink mt-1">
                Official <span className="text-blue-gradient">Certificates</span>
              </h2>
            </div>
            <Link
              href="/certificates"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider self-start sm:self-auto"
            >
              View All Certificates →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {certificates.slice(0, 3).map((cert, idx) => (
              <RevealBounce key={cert.title} delayMs={idx * 60}>
                <Link
                  href="/certificates"
                  className="h-full glass-card rounded-2xl overflow-hidden bounce-card flex flex-col justify-between group"
                >
                  <div className="aspect-[1.414/1] bg-slate-50 overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-sm sm:text-base text-brand-ink truncate">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-brand-muted truncate">{cert.issuer}</p>
                    </div>
                    <span className="text-brand-accent font-semibold shrink-0">↗</span>
                  </div>
                </Link>
              </RevealBounce>
            ))}
          </div>
        </ScrollScale>
      </section>

      {/* INSTAGRAM CTA */}
      <section className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                <Instagram className="w-3.5 h-3.5" />
                Instagram · @faizanalifx
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-brand-ink">
                Connect With Me On <span className="text-blue-gradient">Instagram</span>
              </h2>
              <p className="text-xs sm:text-sm text-brand-body">
                “Marketer · Paid Ads | eCom | Creative Strategist — Turning Attention Into Revenue.”
              </p>
            </div>
            <a
              href={profile.instagram}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider shrink-0 inline-flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              Open Instagram ↗
            </a>
          </div>
        </ScrollScale>
      </section>
    </main>
  );
}
