import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { useCms } from "@/src/lib/cmsStore";
import { RevealBounce, ScrollScale } from "@/src/components/Motion";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        q: "Which ad platforms do you manage?",
        a: "I have 8+ years of hands-on experience managing paid advertising across Meta Ads (Facebook & Instagram), Google & YouTube Ads, TikTok Ads, and Snapchat Ads for e-commerce brands.",
      },
      {
        q: "Do I work directly with you?",
        a: "Yes. Every engagement is 1-on-1 directly with me—covering strategy, account audits, creative direction, campaign execution, and weekly profit reporting without junior hand-offs.",
      },
      {
        q: "Which markets and niches have you scaled?",
        a: "I have scaled DTC and Shopify stores across Pakistan, UAE, UK, and US markets in apparel, health supplements, home decor, beauty, footwear, and lifestyle niches.",
      },
      {
        q: "How do I book a consultation before getting started?",
        a: "You can pick a 30-minute slot in the Strategy Consultation section on this page, add it directly to Google Calendar, or message me on WhatsApp at 03126109121.",
      },
      {
        q: "Are your results and certifications verified?",
        a: "Yes. You can browse real ad account screenshots inside Case Studies and verify 26+ official certifications across Meta, TikTok, Google Gemini AI, Google Ads, and Analytics.",
      },
      {
        q: "Do you offer custom retainers for high-spend stores?",
        a: "Yes. Retainers and quarterly consulting plans are tailored to your monthly ad spend, channel mix, creative volume, and profit targets.",
      },
    ],
  },
  {
    id: "paid-ads",
    label: "Paid Ads",
    items: [
      {
        q: "How do you decide when to scale or kill a campaign?",
        a: "Every optimization decision is tied to unit economics—gross margin, break-even ROAS, AOV, CAC, and contribution profit—never vanity CTR or CPM alone.",
      },
      {
        q: "Do you handle Pixel, CAPI, and GA4 tracking checks?",
        a: "Yes. Before scaling spend, I audit Pixel / Conversion API match quality, UTM hygiene, and Shopify attribution so ad algorithms receive accurate purchase signals.",
      },
      {
        q: "What monthly ad spend do you typically work with?",
        a: "I work with both growing stores ready to structure profitable testing and established brands spending aggressively across multiple countries and product catalogs.",
      },
      {
        q: "How often will I receive performance reports?",
        a: "You get transparent, live reporting with zero black-box dashboards—bi-weekly or weekly executive breakdowns covering spend, revenue, ROAS, CAC, and next actions.",
      },
    ],
  },
  {
    id: "creative",
    label: "Creative Strategy",
    items: [
      {
        q: "Do you provide ad concepts, hooks, and creative briefs?",
        a: "Yes. I build structured creative briefs with scroll-stopping hooks, buyer angles, script outlines, and visual direction grounded in live ad account performance data.",
      },
      {
        q: "How do you prevent ad fatigue when scaling budgets?",
        a: "Through disciplined weekly creative testing matrices—iterating winning hooks, problem-solution angles, UGC formats, and offer framing before CPAs climb.",
      },
      {
        q: "Can you audit my existing ads before we launch new ones?",
        a: "Yes. I review your current active and paused creatives, landing pages, and offer structure to identify fast wins—and you can also test instant feedback in the AI Growth Lab.",
      },
      {
        q: "Do you optimize Shopify funnels beyond the ad click?",
        a: "Yes. I map the full journey from first click to product page, bundle offers, checkout friction, AOV lifts, and retention flows so paid traffic converts profitably.",
      },
    ],
  },
  {
    id: "process",
    label: "Working Together",
    items: [
      {
        q: "Do I keep full ownership of my ad accounts and data?",
        a: "100%. You always retain complete ownership of your Meta Business Manager, Google Ads, TikTok Ads, Pixel, and store analytics accounts.",
      },
      {
        q: "How do we communicate day-to-day?",
        a: "Direct 1-on-1 access on WhatsApp for quick updates, plus scheduled Google Meet strategy calls to review numbers and align on upcoming launches.",
      },
      {
        q: "How quickly can we get started after our discovery call?",
        a: "Once we confirm scope and access, I typically complete the full account & tracking audit within the first few days and roll out the structured action plan immediately.",
      },
      {
        q: "Can I try any free tools on this site first?",
        a: "Yes—check out the AI Growth Lab for instant ad audits and hook ideas, or connect Google Drive, Sheets, Calendar, Meet, and Gmail in the Workspace Hub.",
      },
    ],
  },
];

export function FaqSection() {
  const { profile } = useCms();
  const [activeCategory, setActiveCategory] = useState<string>(FAQ_CATEGORIES[0].id);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const currentGroup =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCategory) ?? FAQ_CATEGORIES[0];

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setOpenIndex(null);
  };

  return (
    <section id="faqs" className="py-4 sm:py-6 px-3 sm:px-6 lg:px-8 bg-white">
      <ScrollScale>
        <div className="max-w-[920px] mx-auto rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#F5F9FF] via-[#F7FAFF] to-[#EEF5FF] overflow-hidden">
          <div className="px-4 sm:px-8 pt-7 sm:pt-9 pb-6 sm:pb-8">
            <RevealBounce className="text-center">
              <h2 className="font-display font-black tracking-tight text-3xl sm:text-5xl text-brand-ink">
                FAQs
              </h2>
            </RevealBounce>

            <div className="mt-4 sm:mt-5 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`shrink-0 px-4 py-2 rounded-full font-display text-xs sm:text-[13px] font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-brand-accent text-white shadow-[0_8px_18px_-8px_rgba(8,108,232,0.55)]"
                        : "bg-white text-brand-body hover:text-brand-accent"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 sm:mt-5 space-y-2">
              {currentGroup.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={`${currentGroup.id}-${idx}`}
                    className={`rounded-2xl bg-white transition-all duration-300 ${
                      isOpen
                        ? "shadow-[0_12px_28px_-14px_rgba(8,108,232,0.28)]"
                        : "shadow-[0_4px_14px_-10px_rgba(8,108,232,0.14)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 text-left flex items-center gap-3"
                    >
                      <span
                        className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center font-display font-semibold text-xs sm:text-sm transition-colors ${
                          isOpen
                            ? "bg-brand-accent text-white"
                            : "bg-[#F2F7FF] text-brand-accent"
                        }`}
                      >
                        {idx + 1}
                      </span>

                      <span className="flex-1 font-display font-semibold text-[13.5px] sm:text-[15px] text-brand-ink leading-snug">
                        {item.q}
                      </span>

                      <span
                        className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-brand-accent text-white rotate-45"
                            : "bg-[#0F172A] text-white"
                        }`}
                      >
                        <Plus className="w-4 h-4 stroke-[2.25]" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-3.5 pl-[56px] sm:pl-[60px] text-xs sm:text-sm text-brand-body leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 text-center space-y-2">
              <p className="text-xs sm:text-sm text-brand-muted">
                Have any other questions?
              </p>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-display font-bold text-sm sm:text-base text-brand-accent"
              >
                <span className="border-b-2 border-brand-accent pb-0.5">
                  Contact me on WhatsApp
                </span>
                <span className="w-7 h-7 rounded-full bg-brand-accent text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </ScrollScale>
    </section>
  );
}
