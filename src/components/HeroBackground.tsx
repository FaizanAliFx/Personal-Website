import type { ComponentType } from "react";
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

interface FloatingLogo {
  Icon: ComponentType<{ className?: string }>;
  label: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  sizeClass: string;
  rotate: string;
  delay: string;
  duration: string;
  anim: string;
  desktopOnly?: boolean;
}

const FLOATING_LOGOS: FloatingLogo[] = [
  {
    Icon: MetaAds3D,
    label: "Meta Ads",
    top: "12%",
    left: "3.5%",
    sizeClass: "w-10 h-10 lg:w-12 lg:h-12",
    rotate: "-10deg",
    delay: "0s",
    duration: "5.8s",
    anim: "tc-float-3d",
  },
  {
    Icon: GoogleAds3D,
    label: "Google Ads",
    top: "10%",
    right: "4%",
    sizeClass: "w-10 h-10 lg:w-12 lg:h-12",
    rotate: "9deg",
    delay: "0.4s",
    duration: "6.4s",
    anim: "tc-float-3d-alt",
  },
  {
    Icon: YouTube3D,
    label: "YouTube",
    top: "38%",
    left: "2%",
    sizeClass: "w-9 h-9 lg:w-11 lg:h-11",
    rotate: "7deg",
    delay: "0.9s",
    duration: "6.1s",
    anim: "tc-float-3d-alt",
    desktopOnly: true,
  },
  {
    Icon: TikTok3D,
    label: "TikTok",
    top: "36%",
    right: "2.5%",
    sizeClass: "w-9 h-9 lg:w-11 lg:h-11",
    rotate: "-8deg",
    delay: "1.2s",
    duration: "5.9s",
    anim: "tc-float-3d",
    desktopOnly: true,
  },
  {
    Icon: Instagram3D,
    label: "Instagram",
    bottom: "18%",
    left: "3%",
    sizeClass: "w-9 h-9 lg:w-11 lg:h-11",
    rotate: "-6deg",
    delay: "0.7s",
    duration: "6.6s",
    anim: "tc-float-3d",
  },
  {
    Icon: Shopify3D,
    label: "Shopify",
    bottom: "16%",
    right: "3.5%",
    sizeClass: "w-9 h-9 lg:w-11 lg:h-11",
    rotate: "8deg",
    delay: "1.4s",
    duration: "6.2s",
    anim: "tc-float-3d-alt",
  },
  {
    Icon: Facebook3D,
    label: "Facebook",
    top: "26%",
    left: "11%",
    sizeClass: "w-8 h-8 xl:w-9 xl:h-9",
    rotate: "11deg",
    delay: "1.8s",
    duration: "7s",
    anim: "tc-float-3d",
    desktopOnly: true,
  },
  {
    Icon: Google3D,
    label: "Google",
    top: "25%",
    right: "11%",
    sizeClass: "w-8 h-8 xl:w-9 xl:h-9",
    rotate: "-9deg",
    delay: "1.1s",
    duration: "6.8s",
    anim: "tc-float-3d-alt",
    desktopOnly: true,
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
      <div className="animate-pulse-glow absolute -top-24 -right-20 w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] rounded-full blur-[95px] bg-[#086CE8]/[0.14]" />
      <div
        className="animate-pulse-glow absolute -bottom-24 -left-20 w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] rounded-full blur-[90px] bg-[#0B8FF3]/[0.12]"
        style={{ animationDelay: "2.1s" }}
      />

      {/* Subtle sweeping horizontal light lines */}
      <div className="animate-sweep-lr absolute top-[22%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#086CE8]/20 to-transparent" />
      <div className="animate-sweep-rl absolute bottom-[24%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0B8FF3]/20 to-transparent" />

      {/* Rotating dashed orbital ring behind headline */}
      <div className="animate-spin-slow hidden sm:block absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full border border-dashed border-[#086CE8]/20" />

      {/* Floating borderless 3D brand logos matching Footer */}
      {FLOATING_LOGOS.map(
        ({ Icon, label, sizeClass, rotate, delay, duration, anim, desktopOnly, ...pos }) => (
          <span
            key={label}
            className={`${
              desktopOnly ? "hidden xl:flex" : "hidden md:flex"
            } items-center justify-center absolute opacity-90 ${anim}`}
            style={{
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              right: pos.right,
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
