import {
  Activity,
  Award,
  BarChart3,
  Globe,
  Layers,
  Leaf,
  Rocket,
  Shield,
  ShoppingCart,
  Target,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface FloatingItem {
  Icon: LucideIcon;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  size: number;
  delay: string;
  duration: string;
  anim: string;
  badge: boolean;
  tone: "blue" | "slate";
}

const FLOATING_ITEMS: FloatingItem[] = [
  { Icon: Zap, top: "6%", left: "3%", size: 22, delay: "0s", duration: "7.5s", anim: "animate-drift-lr", badge: true, tone: "blue" },
  { Icon: Target, top: "12%", right: "5%", size: 26, delay: "0.6s", duration: "8.5s", anim: "animate-drift-rl", badge: false, tone: "slate" },
  { Icon: TrendingUp, top: "24%", left: "14%", size: 20, delay: "1.1s", duration: "9s", anim: "animate-sweep-lr", badge: false, tone: "blue" },
  { Icon: Layers, top: "31%", right: "15%", size: 21, delay: "0.3s", duration: "8s", anim: "animate-sweep-rl", badge: true, tone: "blue" },
  { Icon: Globe, top: "46%", left: "5%", size: 24, delay: "1.8s", duration: "7.2s", anim: "animate-drift-rl", badge: false, tone: "slate" },
  { Icon: BarChart3, top: "52%", right: "6%", size: 22, delay: "0.9s", duration: "8.8s", anim: "animate-drift-lr", badge: true, tone: "blue" },
  { Icon: Rocket, top: "66%", left: "18%", size: 19, delay: "2.2s", duration: "9.6s", anim: "animate-sweep-lr", badge: false, tone: "blue" },
  { Icon: Shield, top: "70%", right: "20%", size: 21, delay: "1.4s", duration: "7.8s", anim: "animate-sweep-rl", badge: false, tone: "slate" },
  { Icon: Award, bottom: "11%", left: "7%", size: 22, delay: "0.4s", duration: "8.4s", anim: "animate-drift-lr", badge: true, tone: "blue" },
  { Icon: ShoppingCart, bottom: "10%", right: "7%", size: 22, delay: "1.6s", duration: "8.6s", anim: "animate-drift-rl", badge: false, tone: "blue" },
  { Icon: Activity, bottom: "14%", left: "34%", size: 20, delay: "1.2s", duration: "9.2s", anim: "animate-drift-rl", badge: true, tone: "blue" },
  { Icon: Leaf, top: "17%", left: "42%", size: 18, delay: "2s", duration: "10s", anim: "animate-sweep-lr", badge: false, tone: "slate" },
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
      <div className="animate-pulse-glow absolute -top-24 -right-20 w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] rounded-full blur-[95px] bg-[#086CE8]/[0.16]" />
      <div
        className="animate-pulse-glow absolute -bottom-24 -left-20 w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] rounded-full blur-[90px] bg-[#0B8FF3]/[0.14]"
        style={{ animationDelay: "2.1s" }}
      />

      {/* Subtle sweeping horizontal light lines */}
      <div className="animate-sweep-lr absolute top-[22%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#086CE8]/25 to-transparent" />
      <div className="animate-sweep-rl absolute bottom-[24%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0B8FF3]/25 to-transparent" />

      {/* Rotating dashed orbital ring behind headline */}
      <div className="animate-spin-slow hidden sm:block absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full border border-dashed border-[#086CE8]/25" />

      {/* Floating icon badges & minimal outline icons */}
      {FLOATING_ITEMS.map(({ Icon, badge, tone, size, delay, duration, anim, ...pos }, idx) => (
        <div
          key={idx}
          className={`hidden sm:flex items-center justify-center absolute ${anim} ${
            badge
              ? "w-11 h-11 rounded-2xl bg-white/90 border border-[#086CE8]/15 shadow-[0_10px_28px_-6px_rgba(8,108,232,0.18)] backdrop-blur-sm"
              : "opacity-55"
          }`}
          style={{
            top: pos.top,
            bottom: pos.bottom,
            left: pos.left,
            right: pos.right,
            animationDelay: delay,
            animationDuration: duration,
          }}
        >
          <Icon
            size={size}
            strokeWidth={1.75}
            className={
              badge
                ? "text-[#086CE8]/45"
                : tone === "blue"
                ? "text-[#086CE8]/55"
                : "text-slate-400/75"
            }
          />
        </div>
      ))}
    </div>
  );
}
