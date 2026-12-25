import { useState } from "react";
import { Check } from "lucide-react";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";
import { RevealBounce, ScrollScale } from "@/src/components/Motion";

export function ChargesPage() {
  const { packages } = useCms();
  const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");

  return (
    <main className="bg-intrax-grid py-10 sm:py-14">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollScale>
          <RevealBounce className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Charges &amp; Retainers
            </span>
            <h1 className="font-display font-black uppercase text-3xl sm:text-5xl text-brand-ink mt-3 leading-[1.04]">
              Transparent <span className="text-blue-gradient">1-on-1 Charges</span>
            </h1>
            <p className="text-brand-body text-sm sm:text-base mt-2.5 leading-relaxed">
              Pick a tier below — clicking any package automatically pre-selects it inside the
              Contact inquiry form.
            </p>
          </RevealBounce>

          <div className="space-y-8">
            <div className="flex justify-center">
              <div className="inline-flex p-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 shadow-sm">
                <button
                  type="button"
                  onClick={() => setBilling("monthly")}
                  className={`px-5 py-2 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-all ${
                    billing === "monthly" ? "bg-brand-accent text-white shadow-sm" : "text-brand-body"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling("quarterly")}
                  className={`px-5 py-2 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-all ${
                    billing === "quarterly"
                      ? "bg-brand-accent text-white shadow-sm"
                      : "text-brand-body"
                  }`}
                >
                  Quarterly (Save 10%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              {packages.map((pkg, idx) => (
                <RevealBounce key={pkg.name} delayMs={idx * 75}>
                  <div
                    className={`h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative bounce-card ${
                      pkg.popular
                        ? "bg-brand-ink text-white border-2 border-brand-accent shadow-2xl"
                        : "glass-card text-brand-ink"
                    }`}
                  >
                    {pkg.popular && (
                      <span className="absolute -top-3.5 left-6 px-4 py-1 rounded-full bg-brand-accent text-white font-display font-semibold text-[11px] uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}
                    <div>
                      <h2 className="font-display font-semibold uppercase text-lg sm:text-xl">
                        {pkg.name}
                      </h2>
                      <p
                        className={`text-sm mt-1.5 ${
                          pkg.popular ? "text-slate-300" : "text-brand-body"
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                      <div className="mt-5 pb-5 border-b border-current/10">
                        <span className="font-display font-bold text-3xl sm:text-4xl tabular-nums">
                          {billing === "monthly" ? pkg.monthly : pkg.quarterly}
                        </span>
                        <span
                          className={`text-xs font-semibold ml-1.5 ${
                            pkg.popular ? "text-slate-400" : "text-brand-muted"
                          }`}
                        >
                          /{billing === "monthly" ? "month" : "quarter"}
                        </span>
                      </div>
                      <ul className="space-y-3 mt-5 text-sm">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                pkg.popular ? "text-brand-highlight" : "text-brand-accent"
                              }`}
                            />
                            <span className={pkg.popular ? "text-slate-200" : "text-brand-body"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/contact?package=${encodeURIComponent(pkg.name)}`}
                      className={`mt-7 w-full py-3.5 rounded-full text-center font-display text-xs font-semibold uppercase tracking-wider transition-all ${
                        pkg.popular
                          ? "bg-brand-accent text-white hover:bg-brand-accent2"
                          : "btn-personal-primary"
                      }`}
                    >
                      Choose {pkg.name} →
                    </Link>
                  </div>
                </RevealBounce>
              ))}
            </div>
          </div>
        </ScrollScale>
      </div>
    </main>
  );
}
