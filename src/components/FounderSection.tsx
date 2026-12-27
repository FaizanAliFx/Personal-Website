import { ArrowUpRight } from "lucide-react";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";
import { RevealBounce, ScrollScale } from "@/src/components/Motion";

export function FounderSection() {
  const { profile } = useCms();

  return (
    <section id="founder" className="py-4 sm:py-6 px-3 sm:px-6 lg:px-8 bg-white">
      <ScrollScale>
        <div className="max-w-[1140px] mx-auto rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#F5F9FF] via-white to-[#F2F7FF] overflow-hidden relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-blue-100/60 blur-3xl"
          />

          <div className="relative z-10 px-4 sm:px-8 pt-7 sm:pt-9 pb-6 sm:pb-7 text-center">
            <RevealBounce>
              <h2 className="font-display font-black tracking-tight text-[clamp(1.65rem,7.2vw,3.5rem)] leading-[1.05] text-brand-ink whitespace-nowrap">
                Meet the <span className="text-brand-accent">strategist</span>
              </h2>

              <div className="mt-3 max-w-md mx-auto space-y-0.5">
                <p className="font-display font-bold text-sm sm:text-base text-brand-ink">
                  Your growth partner for profitable paid ads.
                </p>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  Explore {profile.experienceYears}+ years of hands-on scaling, creative direction,
                  and verified e-commerce growth.
                </p>
              </div>
            </RevealBounce>

            <div className="relative mt-4 sm:mt-6 max-w-5xl mx-auto flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none w-full flex items-center justify-center gap-[20vw] sm:gap-[175px] lg:gap-[215px] leading-[0.8] font-display font-black tracking-[-0.04em] text-[42vw] sm:text-[260px] lg:text-[320px] translate-y-4 sm:translate-y-7"
              >
                <span className="text-[#0F172A]">F</span>
                <span className="bg-gradient-to-b from-[#0B8FF3] via-[#086CE8] to-[#054FB3] bg-clip-text text-transparent">
                  A
                </span>
              </div>

              <div className="relative z-10 -mt-[40vw] sm:-mt-[235px] lg:-mt-[280px] w-[235px] sm:w-[295px] lg:w-[335px] mx-auto group">
                <img
                  src="/images/faizan-profile.webp"
                  alt={profile.name}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="w-full h-auto object-contain drop-shadow-[0_18px_30px_rgba(8,108,232,0.18)] transition-transform duration-500 group-hover:scale-[1.02]"
                />

                <div className="relative z-20 -mt-12 sm:-mt-14 mx-auto max-w-[290px] sm:max-w-[310px] rounded-2xl bg-gradient-to-br from-[#086CE8] to-[#0B8FF3] shadow-[0_16px_34px_-12px_rgba(8,108,232,0.5)] px-5 py-3.5 sm:py-4 text-white text-center">
                  <div className="font-display font-bold text-lg sm:text-xl leading-tight tracking-tight">
                    {profile.name}
                  </div>
                  <div className="text-[11px] sm:text-xs text-blue-50 font-medium mt-0.5">
                    Performance Marketer &amp; Creative Strategist
                  </div>
                  <Link
                    href="/about"
                    className="mt-2.5 inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-full bg-white text-brand-ink font-display font-bold text-xs sm:text-[13px] hover:bg-blue-50 transition-all hover:-translate-y-0.5"
                  >
                    View profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-display font-semibold text-brand-ink">
                <span className="px-3.5 py-1.5 rounded-full bg-white shadow-[0_6px_16px_-10px_rgba(8,108,232,0.25)]">
                  {profile.experienceYears}+ Years Paid Media
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white shadow-[0_6px_16px_-10px_rgba(8,108,232,0.25)]">
                  {profile.certCount}+ Official Certificates
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white shadow-[0_6px_16px_-10px_rgba(8,108,232,0.25)]">
                  PK · UAE · UK · US Markets
                </span>
              </div>
            </div>
          </div>
        </div>
      </ScrollScale>
    </section>
  );
}
