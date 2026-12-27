import { type ComponentType, useId } from "react";
import { BarChart3, Filter, Sparkles, TrendingUp } from "lucide-react";

interface IconProps {
  className?: string;
}

export const BRAND_3D_LOGOS = {
  facebook: "/images/logos-3d/facebook.png",
  google: "/images/logos-3d/google.png",
  youtube: "/images/logos-3d/youtube.png?v=2",
  instagram: "/images/logos-3d/instagram.png",
  shopify: "/images/logos-3d/shopify.png",
  metaAds: "/images/logos-3d/meta-ads.png",
  googleAds: "/images/logos-3d/google-ads.png",
  tiktok: "/images/logos-3d/tiktok.png",
  snapchat: "/images/logos-3d/snapchat.png",
} as const;

function Logo3DImage({
  src,
  alt,
  className = "w-7 h-7",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      className={`${className} object-contain select-none pointer-events-none shrink-0 drop-shadow-[0_6px_12px_rgba(8,108,232,0.18)]`}
    />
  );
}

export function Facebook3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.facebook} alt="Facebook" className={className} eager={eager} />;
}

export function Google3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.google} alt="Google" className={className} eager={eager} />;
}

export function YouTube3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.youtube} alt="YouTube" className={className} eager={eager} />;
}

export function Instagram3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.instagram} alt="Instagram" className={className} eager={eager} />;
}

export function Shopify3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.shopify} alt="Shopify" className={className} eager={eager} />;
}

export function MetaAds3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.metaAds} alt="Meta Ads" className={className} eager={eager} />;
}

export function GoogleAds3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.googleAds} alt="Google Ads" className={className} eager={eager} />;
}

export function TikTok3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.tiktok} alt="TikTok" className={className} eager={eager} />;
}

export function Snapchat3D({ className = "w-7 h-7", eager = false }: IconProps & { eager?: boolean }) {
  return <Logo3DImage src={BRAND_3D_LOGOS.snapchat} alt="Snapchat" className={className} eager={eager} />;
}

export function MetaIcon({ className = "w-5 h-5" }: IconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#0082FB" />
          <stop offset="100%" stopColor="#0064E0" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M6.9 6.6C4 6.6 1.8 9.2 1.8 12.6c0 2.9 1.6 4.8 3.9 4.8 1.8 0 3.1-1 4.6-3.4l1.2-2.1 1.3 2.1c1.5 2.4 2.8 3.4 4.5 3.4 2.3 0 3.9-1.9 3.9-4.8 0-3.4-2.2-6-5.1-6-1.9 0-3.3 1.1-4.8 3.3l-.7 1.1-.7-1.1C8.8 7.7 8 6.6 6.9 6.6zm-.1 2.2c1.1 0 2 .9 3.1 2.6l.9 1.5-.9 1.6c-1 1.6-1.9 2.3-2.9 2.3-1.3 0-2.1-1.1-2.1-3 0-2.2.8-5 2-5zm10.4 0c1.2 0 2 2.8 2 5 0 1.9-.8 3-2.1 3-1 0-1.9-.7-2.9-2.3l-.9-1.6.9-1.5c1.1-1.7 2-2.6 3-2.6z"
      />
    </svg>
  );
}

export function GoogleAdsIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#FBBC04"
        d="M3.2 17.6L9.7 5.7a2.4 2.4 0 014.2 2.3L7.4 19.9a2.4 2.4 0 01-4.2-2.3z"
      />
      <path
        fill="#4285F4"
        d="M13.9 5.7l6.6 11.9a2.4 2.4 0 01-4.2 2.3L9.7 8a2.4 2.4 0 014.2-2.3z"
      />
      <circle cx="5.4" cy="18.7" r="2.5" fill="#34A853" />
    </svg>
  );
}

export function YouTubeIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.8" fill="#FF0000" />
      <path d="M9.8 8.8l6 3.2-6 3.2V8.8z" fill="#FFFFFF" />
    </svg>
  );
}

export function CreativePaletteIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#086CE8"
        d="M12 2.8C6.9 2.8 2.8 6.6 2.8 11.4c0 4.4 3.4 7.8 7.6 7.8h1.1c.9 0 1.6.7 1.6 1.6 0 .4-.1.7-.3 1-.2.3-.1.7.3.8.5.1 1 .2 1.5.2 4.1 0 6.6-3.2 6.6-7.6C21.2 7.4 17.1 2.8 12 2.8z"
      />
      <circle cx="7.4" cy="11.5" r="1.25" fill="#FFFFFF" />
      <circle cx="9.6" cy="7.5" r="1.25" fill="#FFFFFF" />
      <circle cx="14.3" cy="7.3" r="1.25" fill="#FFFFFF" />
      <circle cx="16.9" cy="11" r="1.25" fill="#FFFFFF" />
    </svg>
  );
}

const HERO_CHIPS = [
  { label: "Meta Ads", Icon: MetaAds3D },
  { label: "Google Ads", Icon: GoogleAds3D },
  { label: "YouTube Ads", Icon: YouTube3D },
  { label: "TikTok Ads", Icon: TikTok3D },
];

export function PlatformBadgeChips({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-nowrap items-center justify-center gap-1.5 sm:gap-3 overflow-x-auto no-scrollbar max-w-full ${className}`}
    >
      {HERO_CHIPS.map(({ label, Icon }) => (
        <span
          key={label}
          className="inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-4.5 py-1.5 sm:py-2.5 rounded-full bg-white shadow-[0_8px_22px_-10px_rgba(8,108,232,0.24)] font-display text-[11px] sm:text-[15px] lg:text-base font-semibold text-brand-ink whitespace-nowrap shrink-0 transition-transform duration-300 hover:-translate-y-0.5"
        >
          <Icon className="w-[18px] h-[18px] sm:w-6 sm:h-6 lg:w-7 lg:h-7 shrink-0" eager />
          <span>{label}</span>
        </span>
      ))}
    </div>
  );
}

function BlueStrategyIcon({
  Icon,
}: {
  Icon: ComponentType<{ className?: string }>;
}) {
  return <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-brand-accent shrink-0" />;
}

const CreativeStrategyTickerIcon = () => (
  <CreativePaletteIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
);
const UnitEconomicsIcon = () => <BlueStrategyIcon Icon={TrendingUp} />;
const FunnelMappingIcon = () => <BlueStrategyIcon Icon={Filter} />;
const RoasModelingIcon = () => <BlueStrategyIcon Icon={BarChart3} />;
const HooksAnglesIcon = () => <BlueStrategyIcon Icon={Sparkles} />;

const COMBINED_TICKER: Array<{
  label: string;
  Icon?: ComponentType<{ className?: string; eager?: boolean }>;
}> = [
  { label: "Meta Ads", Icon: MetaAds3D },
  { label: "TikTok Ads", Icon: TikTok3D },
  { label: "Google Ads", Icon: GoogleAds3D },
  { label: "Snapchat Ads", Icon: Snapchat3D },
  { label: "YouTube Ads", Icon: YouTube3D },
  { label: "Creative Strategy", Icon: CreativeStrategyTickerIcon },
  { label: "Unit Economics", Icon: UnitEconomicsIcon },
  { label: "Instagram", Icon: Instagram3D },
  { label: "Funnel Mapping", Icon: FunnelMappingIcon },
  { label: "Facebook", Icon: Facebook3D },
  { label: "ROAS & CAC Modeling", Icon: RoasModelingIcon },
  { label: "Shopify", Icon: Shopify3D },
  { label: "Hooks & Ad Angles", Icon: HooksAnglesIcon },
];

export function PlatformStrip() {
  const repeated = [...COMBINED_TICKER, ...COMBINED_TICKER];
  return (
    <section
      aria-label="Advertising platforms and expertise"
      className="bg-[#F5F9FF] py-3 sm:py-3.5 overflow-hidden"
    >
      <div className="marquee-track flex items-center" style={{ animationDuration: "38s" }}>
        {repeated.map(({ label, Icon }, idx) => (
          <span
            key={`${label}-${idx}`}
            className="group inline-flex items-center gap-2 sm:gap-2.5 shrink-0 font-display font-semibold text-xs sm:text-sm uppercase tracking-wide text-brand-ink px-3.5 sm:px-5"
          >
            {Icon && (
              <Icon
                className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 transition-transform duration-300 group-hover:scale-110"
                eager
              />
            )}
            <span className="whitespace-nowrap">{label}</span>
            <span className="text-brand-accent text-[10px] sm:text-xs ml-2 sm:ml-3">★</span>
          </span>
        ))}
      </div>
    </section>
  );
}
