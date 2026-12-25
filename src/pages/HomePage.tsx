import { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Play,
  Star,
  Video,
  X,
} from "lucide-react";
import {
  FAQS,
  FEATURED_CASE_STUDIES,
  MARQUEE_ITEMS,
  PROCESS_STEPS,
  WARRANTIES,
  type Review,
} from "@/src/data/siteData";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";
import {
  BarsIcon,
  PulseTargetIcon,
  RocketIcon,
  ShieldIcon,
  SpinIcon,
} from "@/src/components/AnimatedIcons";
import { HeroBackground } from "@/src/components/HeroBackground";
import { MediaGuard } from "@/src/components/MediaGuard";
import { RevealBounce, ScrollScale } from "@/src/components/Motion";

const HERO_FEATURES = [
  {
    Icon: SpinIcon,
    text: "8 years of hands-on paid advertising across Meta, TikTok, Google & Snapchat grounded in unit economics.",
  },
  {
    Icon: PulseTargetIcon,
    text: "Creative strategist building ad concepts, scroll-stopping hooks, angles & creative briefs from live data.",
  },
  {
    Icon: BarsIcon,
    text: "Margin, AOV, CAC & contribution profit optimization — mapping funnels from first click to repeat purchase.",
  },
  {
    Icon: RocketIcon,
    text: "26+ official Meta, Google & TikTok certifications backed by a Marketing degree from South Asia University, Lahore.",
  },
];

const FLOW_CARDS = [
  {
    href: "/case-studies",
    num: "01",
    title: "Case Studies",
    desc: "Verified ad accounts, strategy, and real ROAS.",
    Icon: BarsIcon,
  },
  {
    href: "/about",
    num: "02",
    title: "About Me",
    desc: "My 8-year journey, degree, and paid media expertise.",
    Icon: PulseTargetIcon,
  },
  {
    href: "/certificates",
    num: "03",
    title: "Certificates",
    desc: "26+ official Meta, Google, and TikTok certifications.",
    Icon: ShieldIcon,
  },
  {
    href: "/charges",
    num: "04",
    title: "Charges",
    desc: "Clear monthly & quarterly 1-on-1 consulting.",
    Icon: RocketIcon,
  },
];

export function HomePage() {
  const { profile, portfolioBrands, reviews } = useCms();
  const [activeVideo, setActiveVideo] = useState<Review | null>(null);
  const [selectedDay, setSelectedDay] = useState("Tomorrow");
  const [selectedTime, setSelectedTime] = useState("03:00 PM PKT");
  const [slotConfirmed, setSlotConfirmed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const videoReviews = reviews.filter((r) => r.type === "video");
  const textReviews = reviews.filter((r) => r.type === "text");
  const warrantyIcons = [ShieldIcon, BarsIcon, PulseTargetIcon, RocketIcon];

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <main className="bg-intrax-grid">
      {/* HERO */}
      <section className="relative pt-6 pb-8 sm:pt-10 sm:pb-12 bg-white overflow-hidden">
        <HeroBackground />
        <div className="relative z-10 max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealBounce>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              {profile.role} · {profile.experienceYears} Years Exp
            </span>
          </RevealBounce>

          <RevealBounce delayMs={60}>
            <h1 className="font-display font-black uppercase text-[30px] sm:text-5xl lg:text-[62px] leading-[1.05] tracking-tight text-brand-ink max-w-5xl mx-auto mt-4">
              Scaling E-commerce Brands With{" "}
              <span className="text-blue-gradient">Profitable Ads</span> &amp;{" "}
              <span className="text-blue-gradient">Strategy.</span>
            </h1>
          </RevealBounce>

          <RevealBounce delayMs={120}>
            <p className="mt-3.5 text-sm sm:text-base lg:text-lg text-brand-body max-w-2xl mx-auto leading-relaxed">
              I&apos;m <strong className="font-semibold text-brand-ink">{profile.name}</strong> —{" "}
              {profile.role} with {profile.experienceYears} years of hands-on experience managing
              Meta, TikTok, Google &amp; Snapchat Ads.
            </p>
          </RevealBounce>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-6 sm:mt-8 text-left">
            {HERO_FEATURES.map((feat, idx) => (
              <RevealBounce key={idx} delayMs={idx * 75}>
                <div className="h-full relative glass-card rounded-2xl p-4 sm:p-5 bounce-card overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-[0.06] scale-150 pointer-events-none">
                    <feat.Icon className="w-10 h-10" />
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-3">
                    <feat.Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs sm:text-sm text-brand-body leading-relaxed">{feat.text}</p>
                </div>
              </RevealBounce>
            ))}
          </div>

          <RevealBounce delayMs={220}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-6 sm:mt-8 max-w-md sm:max-w-none mx-auto">
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-personal-primary font-display text-xs sm:text-sm font-semibold uppercase tracking-wider"
              >
                View Case Studies
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/charges"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/90 border border-slate-300 hover:border-brand-accent font-display text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-ink transition-all hover:-translate-y-0.5"
              >
                See Charges &amp; Packages
              </Link>
            </div>
          </RevealBounce>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="bg-[#F8FAFC] py-2.5 overflow-hidden">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-display font-semibold text-sm sm:text-base uppercase tracking-wide text-brand-ink inline-flex items-center gap-7 px-3.5"
            >
              {item}
              <span className="text-brand-accent text-xs">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* CONNECTED FLOW */}
      <section className="py-5 sm:py-7">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollScale>
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Explore My Work
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl lg:text-[42px] leading-[1.08] text-brand-ink mt-2.5">
                Everything <span className="text-blue-gradient">Connected</span> In One Flow
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {FLOW_CARDS.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group glass-card rounded-2xl p-4 sm:p-5 min-h-[168px] sm:min-h-[185px] flex flex-col justify-start gap-5 bounce-card relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                      <card.Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-display font-semibold text-brand-muted">
                      {card.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold uppercase text-lg text-brand-ink">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-muted mt-1.5 leading-snug">
                      {card.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollScale>
        </div>
      </section>

      {/* BRAND PORTFOLIO MARQUEE */}
      <ScrollScale>
        <section id="portfolio" className="py-5 sm:py-7">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <RevealBounce className="text-center max-w-2xl mx-auto mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Brand Portfolio
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl text-brand-ink mt-2">
                Scaled <span className="text-blue-gradient">E-commerce Brands</span>
              </h2>
            </RevealBounce>

            <div className="marquee-cards-mask">
              <div className="marquee-cards-track" style={{ animationDuration: "60s" }}>
                {[...portfolioBrands, ...portfolioBrands].map((brand, idx) => (
                  <Link
                    key={`${brand.id}-${idx}`}
                    href="/portfolio"
                    className="w-[270px] sm:w-[310px] shrink-0 glass-card rounded-2xl overflow-hidden bounce-card flex flex-col justify-between"
                  >
                    <div className="h-32 bg-slate-100 relative overflow-hidden media-guard">
                      <img
                        src={brand.image}
                        alt={brand.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <MediaGuard compact />
                      {brand.stats[0]?.value && (
                        <span className="absolute top-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-full bg-brand-ink/85 text-white text-[10px] font-display font-semibold uppercase">
                          {brand.stats[0].value}
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="font-display font-semibold text-sm text-brand-ink truncate">
                        {brand.name}
                      </div>
                      <p className="text-xs text-brand-body line-clamp-2">{brand.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-center mt-6">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider"
              >
                View All Portfolio →
              </Link>
            </div>
          </div>
        </section>
      </ScrollScale>

      {/* CASE STUDIES MARQUEE */}
      <ScrollScale>
        <section id="case-studies" className="py-5 sm:py-7">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <RevealBounce className="text-center max-w-2xl mx-auto mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Verified Performance
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl text-brand-ink mt-2">
                Real-Time <span className="text-blue-gradient">Results</span>
              </h2>
              <p className="text-xs sm:text-sm text-brand-body mt-1.5">
                Every campaign is built around unit economics and creative velocity for measurable,
                repeatable returns.
              </p>
            </RevealBounce>

            <div className="marquee-cards-mask">
              <div className="marquee-cards-track" style={{ animationDuration: "65s" }}>
                {[...FEATURED_CASE_STUDIES, ...FEATURED_CASE_STUDIES].map((cs, idx) => (
                  <Link
                    key={`${cs.id}-${idx}`}
                    href="/case-studies"
                    className="group w-[275px] sm:w-[320px] shrink-0 glass-card rounded-2xl overflow-hidden bounce-card flex flex-col justify-between"
                  >
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-sm text-brand-ink truncate">
                          {cs.title}
                        </span>
                        {cs.metrics[0]?.value && (
                          <span className="px-2.5 py-0.5 rounded-full bg-brand-accent text-white text-[10px] font-display font-semibold uppercase shrink-0">
                            {cs.metrics[0].value}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-brand-body leading-relaxed line-clamp-3">
                        {cs.summary}
                      </p>
                    </div>
                    <div className="mx-4 mb-4 h-28 rounded-xl overflow-hidden relative bg-slate-100 border border-slate-200/70 media-guard">
                      <img
                        src={cs.image}
                        alt={cs.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <MediaGuard compact />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-center mt-6">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider"
              >
                View All Case Studies →
              </Link>
            </div>
          </div>
        </section>
      </ScrollScale>

      {/* CLIENT REVIEWS */}
      <ScrollScale>
        <section id="reviews" className="py-5 sm:py-7 bg-[#F8FAFC]/70">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <RevealBounce className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Client Feedback
              </span>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl text-brand-ink mt-2">
                Client <span className="text-blue-gradient">Video &amp; Text</span> Reviews
              </h2>
            </RevealBounce>

            {/* Video reviews */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold uppercase text-sm sm:text-base tracking-wider text-brand-ink">
                  Video Reviews
                </h3>
                <span className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-accent">
                  {videoReviews.length} Featured
                </span>
              </div>

              <div className="marquee-cards-mask">
                <div className="marquee-cards-track">
                  {[...videoReviews, ...videoReviews, ...videoReviews, ...videoReviews].map(
                    (rev, idx) => (
                      <div
                        key={`${rev.id}-${idx}`}
                        className="w-[285px] sm:w-[360px] shrink-0 glass-card rounded-2xl p-4 sm:p-5 bounce-card flex flex-col justify-between gap-4"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveVideo(rev)}
                          className="w-full py-7 rounded-xl bg-gradient-to-br from-[#0F172A] to-[#086CE8] text-white flex flex-col items-center justify-center gap-2 group hover:brightness-110 transition-all"
                        >
                          <span className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform animate-pulse">
                            <Play className="w-5 h-5 fill-white ml-0.5" />
                          </span>
                          <span className="text-xs font-display font-semibold uppercase tracking-wider">
                            Play Video Testimonial ({rev.videoDuration || "Video"})
                          </span>
                        </button>
                        <p className="text-xs sm:text-sm text-brand-body leading-relaxed">
                          “{rev.quote}”
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <div>
                            <div className="font-display font-semibold text-sm text-brand-ink">
                              {rev.name}
                            </div>
                            <div className="text-[11px] text-brand-muted">{rev.role}</div>
                          </div>
                          <div className="flex items-center gap-0.5 text-amber-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Text reviews */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold uppercase text-sm sm:text-base tracking-wider text-brand-ink">
                  Text Reviews
                </h3>
                <span className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-accent">
                  Written Feedback
                </span>
              </div>

              <div className="marquee-cards-mask">
                <div className="marquee-cards-track" style={{ animationDuration: "32s" }}>
                  {[...textReviews, ...textReviews, ...textReviews, ...textReviews].map(
                    (rev, idx) => (
                      <div
                        key={`${rev.id}-${idx}`}
                        className="w-[285px] sm:w-[350px] shrink-0 glass-card rounded-2xl p-4 sm:p-5 bounce-card flex flex-col justify-between gap-3.5"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-current" />
                              ))}
                            </div>
                            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-display font-semibold uppercase text-brand-accent shrink-0">
                              {rev.highlight}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-brand-body leading-relaxed">
                            “{rev.quote}”
                          </p>
                        </div>
                        <div className="pt-1">
                          <div className="font-display font-semibold text-sm text-brand-ink">
                            {rev.name}
                          </div>
                          <div className="text-[11px] text-brand-muted">{rev.role}</div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollScale>

      {/* PROCESS */}
      <ScrollScale>
        <section id="trust-process" className="py-5 sm:py-7">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <RevealBounce className="text-center max-w-2xl mx-auto mb-6">
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl text-brand-ink">
                Trust <span className="text-blue-gradient">Faizan Ali&apos;s</span> Process
              </h2>
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted mt-1.5">
                Certified Paid Media &amp; Creative Strategist
              </p>
            </RevealBounce>

            <div className="relative max-w-4xl mx-auto glass-card rounded-3xl p-5 sm:p-8 bg-intrax-grid">
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-14 h-14 rotate-45 rounded-2xl bg-white border-2 border-brand-accent shadow-lg items-center justify-center mg-icon-bob">
                <span className="-rotate-45 font-display font-bold text-base text-brand-ink">
                  F<span className="text-blue-gradient">A</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10">
                {PROCESS_STEPS.map((item, idx) => (
                  <RevealBounce key={item.step} delayMs={idx * 70}>
                    <div
                      className={`${
                        idx % 2 === 0 ? "md:text-right md:pr-6" : "md:text-left md:pl-6"
                      } space-y-1`}
                    >
                      <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-brand-accent">
                        {item.step}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-brand-ink">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-body leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </RevealBounce>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollScale>

      {/* MEETING CONSULTATION */}
      <ScrollScale>
        <section id="meeting" className="py-5 sm:py-7 bg-[#F8FAFC]/70">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-5 sm:p-8 space-y-3.5 border-b lg:border-b-0 lg:border-r border-slate-200">
                <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  Strategy Consultation
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-brand-ink leading-tight">
                  Ready to Scale With <span className="text-blue-gradient">{profile.name}?</span>
                </h2>
                <p className="text-xs sm:text-sm text-brand-body leading-relaxed">
                  Book a 1-on-1 strategy session to audit your Meta, TikTok, Google, or Snapchat ad
                  accounts and map out your highest-leverage growth opportunities.
                </p>
                <div className="space-y-2 pt-1.5 text-xs sm:text-sm text-brand-ink font-medium">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-brand-accent shrink-0 mg-icon-bob" />
                    <span>30 Minute 1-on-1 Strategy Session</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-brand-accent shrink-0 mg-icon-bob" />
                    <span>Google Meet / WhatsApp ({profile.phone})</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 p-5 sm:p-8 bg-white/90 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-brand-ink">
                    Select a Date &amp; Time
                  </h3>
                  <p className="text-[11px] font-display font-semibold uppercase tracking-widest text-brand-accent mt-0.5">
                    30 Minute Strategy Session
                  </p>
                  <div className="mt-3.5 space-y-2.5">
                    <div className="grid grid-cols-4 gap-2">
                      {["Tomorrow", "Wed", "Thu", "Fri"].map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => {
                            setSelectedDay(day);
                            setSlotConfirmed(false);
                          }}
                          className={`py-2 rounded-xl text-xs font-display font-semibold border transition-all ${
                            selectedDay === day
                              ? "bg-brand-accent text-white border-brand-accent"
                              : "bg-white text-brand-ink border-slate-200 hover:border-brand-accent"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {["12:00 PM PKT", "03:00 PM PKT", "06:00 PM PKT", "09:00 PM PKT"].map(
                        (time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => {
                              setSelectedTime(time);
                              setSlotConfirmed(false);
                            }}
                            className={`py-2 px-3 rounded-xl text-xs font-display font-semibold border transition-all ${
                              selectedTime === time
                                ? "bg-brand-ink text-white border-brand-ink"
                                : "bg-slate-50 text-brand-body border-slate-200 hover:border-brand-ink"
                            }`}
                          >
                            {time}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {slotConfirmed ? (
                  <div className="rounded-2xl bg-blue-50 border border-blue-200 p-3.5 text-xs sm:text-sm text-brand-ink space-y-1.5">
                    <div className="flex items-center gap-2 font-display font-semibold text-brand-accent">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Slot Selected: {selectedDay} at {selectedTime}
                    </div>
                    <a
                      href={`${profile.whatsapp}?text=${encodeURIComponent(
                        `Hi Faizan, I would like to book a 30-min strategy session for ${selectedDay} at ${selectedTime}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-display font-semibold uppercase tracking-wider text-brand-accent underline"
                    >
                      Confirm Instantly on WhatsApp ({profile.phone}) ↗
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSlotConfirmed(true)}
                    className="w-full py-3 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider"
                  >
                    Confirm {selectedDay} · {selectedTime} →
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </ScrollScale>

      {/* FAQ */}
      <ScrollScale>
        <section id="faqs" className="py-5 sm:py-7">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <RevealBounce className="text-center mb-5 sm:mb-6">
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl text-brand-ink">
                Quick <span className="text-blue-gradient">Answers</span>
              </h2>
            </RevealBounce>

            <div className="max-w-3xl mx-auto space-y-2.5">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q} className="glass-card rounded-2xl overflow-hidden bounce-card">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="font-display font-semibold text-sm sm:text-base text-brand-ink">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-brand-accent shrink-0 transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-4 sm:px-5 pb-3.5 text-xs sm:text-sm text-brand-body leading-relaxed border-t border-slate-100 pt-2.5">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollScale>

      {/* WARRANTIES */}
      <ScrollScale>
        <section className="py-5 sm:py-7 bg-white">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
              {WARRANTIES.map((w, idx) => {
                const Icon = warrantyIcons[idx % warrantyIcons.length];
                return (
                  <RevealBounce key={w.title} delayMs={idx * 70}>
                    <div className="group flex flex-col items-center gap-2 py-2 cursor-default transition-transform duration-300 hover:-translate-y-1">
                      <div
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-50 to-sky-100/80 border border-blue-200/80 ring-4 ring-blue-500/10 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:ring-blue-500/25 group-hover:shadow-[0_8px_22px_-6px_rgba(8,108,232,0.35)]"
                        style={{ animationDelay: `${idx * 0.35}s` }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="font-display font-semibold uppercase text-xs sm:text-[13px] tracking-wide text-brand-ink group-hover:text-brand-accent transition-colors">
                        {w.title}
                      </div>
                      <div className="text-[11px] sm:text-xs text-brand-muted leading-snug">
                        {w.subtitle}
                      </div>
                    </div>
                  </RevealBounce>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollScale>

      {/* VIDEO MODAL */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-xl bg-brand-ink text-white rounded-3xl border border-brand-accent p-5 sm:p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-semibold text-lg">{activeVideo.name}</h3>
                <p className="text-xs text-slate-400">{activeVideo.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video rounded-2xl bg-slate-900 border border-white/10 overflow-hidden flex flex-col items-center justify-center text-center">
              {activeVideo.videoUrl ? (
                <video
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="p-6 flex flex-col items-center gap-2">
                  <Video className="w-9 h-9 text-brand-highlight" />
                  <p className="font-display font-semibold text-sm">Custom Video Testimonial Slot</p>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Attach your client MP4 or YouTube/Loom video URL to play here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
