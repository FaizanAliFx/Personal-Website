import type { ComponentType } from "react";
import {
  Facebook3D,
  Google3D,
  GoogleAds3D,
  Instagram3D,
  MetaAds3D,
  Shopify3D,
  Snapchat3D,
  TikTok3D,
  YouTube3D,
} from "@/src/components/PlatformIcons";

interface FloatingLogo {
  Icon: ComponentType<{ className?: string }>;
  label: string;
  positionClass: string;
  sizeClass: string;
  rotate: string;
  delay: string;
  duration: string;
  anim: string;
}

const FLOATING_LOGOS: FloatingLogo[] = [
  {
    Icon: MetaAds3D,
    label: "Meta Ads",
    positionClass: "top-[2.5%] left-[2.5%] md:top-[12%] md:left-[3.5%]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12",
    rotate: "-10deg",
    delay: "0s",
    duration: "5.8s",
    anim: "tc-float-3d",
  },
  {
    Icon: GoogleAds3D,
    label: "Google Ads",
    positionClass: "top-[2.5%] right-[2.5%] md:top-[10%] md:right-[4%]",
    sizeClass: "w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12",
    rotate: "9deg",
    delay: "0.4s",
    duration: "6.4s",
    anim: "tc-float-3d-alt",
  },
  {
    Icon: Facebook3D,
    label: "Facebook",
    positionClass: "top-[16.5%] left-[1.5%] md:top-[22%] md:left-[7%] xl:top-[26%] xl:left-[11%]",
    sizeClass: "w-5 h-5 sm:w-7 sm:h-7 xl:w-9 xl:h-9",
    rotate: "11deg",
    delay: "1.8s",
    duration: "7s",
    anim: "tc-float-3d",
  },
  {
    Icon: Google3D,
    label: "Google",
    positionClass: "top-[16.5%] right-[1.5%] md:top-[22%] md:right-[7%] xl:top-[25%] xl:right-[11%]",
    sizeClass: "w-5 h-5 sm:w-7 sm:h-7 xl:w-9 xl:h-9",
    rotate: "-9deg",
    delay: "1.1s",
    duration: "6.8s",
    anim: "tc-float-3d-alt",
  },
  {
    Icon: YouTube3D,
    label: "YouTube",
    positionClass: "top-[31%] left-[1%] md:top-[38%] md:left-[2%]",
    sizeClass: "w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-11 lg:h-11",
    rotate: "7deg",
    delay: "0.9s",
    duration: "6.1s",
    anim: "tc-float-3d-alt",
  },
  {
    Icon: TikTok3D,
    label: "TikTok",
    positionClass: "top-[31%] right-[1%] md:top-[36%] md:right-[2.5%]",
    sizeClass: "w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-11 lg:h-11",
    rotate: "-8deg",
    delay: "1.2s",
    duration: "5.9s",
    anim: "tc-float-3d",
  },
  {
    Icon: Instagram3D,
    label: "Instagram",
    positionClass: "bottom-[1.5%] left-[8%] md:bottom-[18%] md:left-[3%]",
    sizeClass: "w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-11 lg:h-11",
    rotate: "-6deg",
    delay: "0.7s",
    duration: "6.6s",
    anim: "tc-float-3d",
  },
  {
    Icon: Shopify3D,
    label: "Shopify",
    positionClass: "bottom-[1.5%] right-[8%] md:bottom-[16%] md:right-[3.5%]",
    sizeClass: "w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-11 lg:h-11",
    rotate: "8deg",
    delay: "1.4s",
    duration: "6.2s",
    anim: "tc-float-3d-alt",
  },
  {
    Icon: Snapchat3D,
    label: "Snapchat",
    positionClass: "bottom-[1.5%] left-1/2 -translate-x-1/2 md:bottom-[5%] md:left-[18%] md:translate-x-0",
    sizeClass: "w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10",
    rotate: "-7deg",
    delay: "0.55s",
    duration: "6.3s",
    anim: "tc-float-3d",
  },
];

export function HeroBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {/* Blueprint grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(8, 108, 232, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(8, 108, 232, 0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Soft pulsing radial blue glow orbs */}
      <div className="animate-pulse-glow absolute -top-24 -right-20 w-[300px] sm:w-[460px] h-[300px] sm:h-[460px] rounded-full blur-[80px] sm:blur-[95px] bg-[#086CE8]/[0.14]" />
      <div
        className="animate-pulse-glow absolute -bottom-24 -left-20 w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full blur-[80px] sm:blur-[90px] bg-[#0B8FF3]/[0.12]"
        style={{ animationDelay: "2.1s" }}
      />

      {/* Subtle sweeping horizontal light lines */}
      <div className="animate-sweep-lr absolute top-[22%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#086CE8]/20 to-transparent" />
      <div className="animate-sweep-rl absolute bottom-[24%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0B8FF3]/20 to-transparent" />

      {/* Rotating dashed orbital ring behind headline */}
      <div className="animate-spin-slow absolute -top-12 sm:-top-16 left-1/2 -translate-x-1/2 w-44 h-44 sm:w-64 sm:h-64 rounded-full border border-dashed border-[#086CE8]/20" />

      {/* Floating borderless 3D brand logos matching Footer (mobile + desktop) */}
      {FLOATING_LOGOS.map(
        ({ Icon, label, positionClass, sizeClass, rotate, delay, duration, anim }) => (
          <span
            key={label}
            className={`flex items-center justify-center absolute opacity-90 ${positionClass} ${anim}`}
            style={{
              animationDelay: delay,
              animationDuration: duration,
            }}
          >
            <span style={{ transform: `rotate(${rotate})` }} className="inline-flex">
              <Icon className={sizeClass} />
            </span>
          </span>
        )
      )}
    </div>
  );
}
