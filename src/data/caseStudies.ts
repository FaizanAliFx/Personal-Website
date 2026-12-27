export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  tags: string[];
  image: string;
  summary: string;
  metrics: CaseStudyMetric[];
  problem: string;
  strategy: string;
  creative: string;
}

export const ALL_CASE_STUDIES: CaseStudy[] = [
  {
    "id": "cs-01",
    "title": "Case Study 01 · Hastamuerte",
    "category": "Shopify",
    "tags": [
      "Meta Ads",
      "Shopify",
      "Streetwear"
    ],
    "image": "/images/case-studies/cs-1.webp",
    "summary": "Hastamuerte generated $1,928,190.59 in total sales with 24,035 orders across 1,096,505 sessions (1.39% CR, $70.63 AOV) from Jan 1 – Sep 12, 2024.",
    "metrics": [
      {
        "value": "$1.9M+",
        "label": "Total Sales"
      },
      {
        "value": "24,035",
        "label": "Orders"
      }
    ],
    "problem": "Scaling paid acquisition aggressively on an urban streetwear store while maintaining strong conversion rate.",
    "strategy": "Full-funnel Facebook & Instagram Ads combining high-intent retargeting with creative-led prospecting.",
    "creative": "High-velocity drop campaigns, lifestyle hooks, and rapid ad variation testing."
  },
  {
    "id": "cs-02",
    "title": "Case Study 02 · ROAS 3.58",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Multi-Product",
      "1,159 Ads"
    ],
    "image": "/images/case-studies/cs-2.webp",
    "summary": "Generated $85,543.55 in purchase conversion value with $23,919.96 ad spend across 1,159 active ads (Aug 1 – 31, 2024), driving 1,507 purchases.",
    "metrics": [
      {
        "value": "ROAS 3.58",
        "label": "Blended Return"
      },
      {
        "value": "1,507",
        "label": "Purchases"
      }
    ],
    "problem": "Maintaining daily purchase volume without CPA spikes across a multi-product catalog.",
    "strategy": "Multi-product campaign segmentation with disciplined budget shifts toward winning SKUs.",
    "creative": "Dynamic product angles and iterative creative testing across 1,159 active ads."
  },
  {
    "id": "cs-03",
    "title": "Case Study 03 · ROAS 4.12",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Profit Scale",
      "1,431 Ads"
    ],
    "image": "/images/case-studies/cs-3.webp",
    "summary": "Generated $111,094.31 in purchase conversion value with $26,933.39 ad spend across 1,431 active ads (Aug 1 – 31, 2024), delivering 1,821 purchases.",
    "metrics": [
      {
        "value": "ROAS 4.12",
        "label": "Blended Return"
      },
      {
        "value": "1,821",
        "label": "Purchases"
      }
    ],
    "problem": "Scaling monthly spend near $27K while keeping ROAS above 4.0x across prospecting and retargeting.",
    "strategy": "Multi-campaign scaling isolating proven winning creatives from fresh hook tests.",
    "creative": "Structured hook/angle matrix focused on 3-second thumb-stop retention."
  },
  {
    "id": "cs-04",
    "title": "Case Study 04 · Sweetapolita",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Meta Ads",
      "DTC Brand"
    ],
    "image": "/images/case-studies/cs-4.webp",
    "summary": "Sweetapolita generated $404,038.45 with 4,418 orders, achieving 1.98% conversion rate ($87.48 AOV) across 212,392 sessions (Jan 1 – Sep 1, 2024).",
    "metrics": [
      {
        "value": "$404K+",
        "label": "Total Sales"
      },
      {
        "value": "4,418",
        "label": "Orders"
      }
    ],
    "problem": "Strengthening ad-to-store funnel alignment and increasing order volume across core and seasonal SKUs.",
    "strategy": "Rebuilt paid acquisition around bundles and repeat-purchase retargeting.",
    "creative": "Product-first visual creatives highlighting assortment value and gifting angles."
  },
  {
    "id": "cs-05",
    "title": "Case Study 05 · $168K+ Sales",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Q4 Scaling",
      "DTC"
    ],
    "image": "/images/case-studies/cs-5.webp",
    "summary": "Delivered $168,327.29 in total sales with 2,827 orders across 164,457 sessions (1.23% CR, $52.41 AOV) during Oct 1 – Dec 28, 2023.",
    "metrics": [
      {
        "value": "$168K+",
        "label": "Total Sales"
      },
      {
        "value": "2,827",
        "label": "Orders"
      }
    ],
    "problem": "Capturing high Q4 demand efficiently while protecting contribution margin during peak auction competition.",
    "strategy": "Aggressive Q4 prospecting layered with offer-driven retargeting sequences.",
    "creative": "Seasonal urgency hooks and clear value-stack product creatives."
  },
  {
    "id": "cs-06",
    "title": "Case Study 06 · Threat Llama",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Stories",
      "Creative"
    ],
    "image": "/images/case-studies/cs-6.webp",
    "summary": "Threat Llama launched multi-creative ad campaigns across Facebook & Instagram Stories during Q4 2023 for high audience engagement.",
    "metrics": [
      {
        "value": "Q4 2023",
        "label": "Campaign Window"
      },
      {
        "value": "IG + FB",
        "label": "Stories Strategy"
      }
    ],
    "problem": "Standing out in mobile-first Story placements with native-feeling creative.",
    "strategy": "Placement-specific creative formatting and strategic Story sequencing.",
    "creative": "High-contrast vertical ad creative built for Facebook & Instagram Stories."
  },
  {
    "id": "cs-07",
    "title": "Case Study 07 · ROAS 5.82",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "790 Ads",
      "Q4 Scale"
    ],
    "image": "/images/case-studies/cs-7.webp",
    "summary": "Generated $64,506.36 with $11,078.82 ad spend across 790 ads during Oct 1 – Dec 31, 2023, driving 834 purchases at 5.82 ROAS.",
    "metrics": [
      {
        "value": "ROAS 5.82",
        "label": "Return on Spend"
      },
      {
        "value": "834",
        "label": "Purchases"
      }
    ],
    "problem": "Sustaining near-6x ROAS across Q4 holiday peaks.",
    "strategy": "Tight CPA guardrails with high-frequency creative rotation across 790 ads.",
    "creative": "Direct-response product demos and social-proof variations."
  },
  {
    "id": "cs-08",
    "title": "Case Study 08 · ROAS 6.49",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "71 Campaigns",
      "High ROAS"
    ],
    "image": "/images/case-studies/cs-8.webp",
    "summary": "Achieved $136,857.74 in revenue with $21,096.24 ad spend across 71 campaigns (Oct 1 – Dec 31, 2023), securing 1,772 purchases at 6.49 ROAS.",
    "metrics": [
      {
        "value": "ROAS 6.49",
        "label": "Return on Spend"
      },
      {
        "value": "1,772",
        "label": "Purchases"
      }
    ],
    "problem": "Scaling purchase volume past $130K while holding efficiency above 6x ROAS.",
    "strategy": "Granular 71-campaign testing & scaling architecture segmented by product line.",
    "creative": "Conversion-focused static & video creatives tailored to buyer intent."
  },
  {
    "id": "cs-09",
    "title": "Case Study 09 · £2.2M+ Sales",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "UK Market",
      "47.6M Reach"
    ],
    "image": "/images/case-studies/cs-9.webp",
    "summary": "Delivered £2,204,453.63 with £342,464.40 ad spend, reaching 47,660,522 people (Jan 1 – Jul 31, 2023) and generating 43,851 purchases at 6.44 ROAS.",
    "metrics": [
      {
        "value": "ROAS 6.44",
        "label": "£2.2M+ Revenue"
      },
      {
        "value": "43,851",
        "label": "Purchases"
      }
    ],
    "problem": "Managing £340K+ ad spend without diminishing returns across broad UK audiences.",
    "strategy": "High-reach prospecting combined with structured dynamic retargeting pools.",
    "creative": "Continuous creative refresh cycle preventing fatigue at 47M+ reach."
  },
  {
    "id": "cs-10",
    "title": "Case Study 10 · £6.27M+ Sales",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "High Scale",
      "110.9M Reach"
    ],
    "image": "/images/case-studies/cs-10.webp",
    "summary": "Generated £6,276,202.80 with £819,357.83 ad spend, achieving 110,946,137 reach (Aug 1 – Dec 31, 2023) and 122,065 purchases at 7.66 ROAS.",
    "metrics": [
      {
        "value": "ROAS 7.66",
        "label": "£6.27M+ Revenue"
      },
      {
        "value": "122,065",
        "label": "Purchases"
      }
    ],
    "problem": "Deploying £819K+ in 5 months while maintaining elite 7.66x return on ad spend.",
    "strategy": "Enterprise-level budget pacing, broad targeting scale, and contribution-profit focus.",
    "creative": "High-volume winning hook iterations built for massive cold traffic."
  },
  {
    "id": "cs-11",
    "title": "Case Study 11 · £3.07M+ Sales",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "113.1M Reach",
      "Scale"
    ],
    "image": "/images/case-studies/cs-11.webp",
    "summary": "Achieved £3,074,102.72 in revenue with £895,959.60 ad spend, reaching 113,137,796 users (May 1 – Aug 10, 2024) and driving 71,478 purchases at 3.43 ROAS.",
    "metrics": [
      {
        "value": "ROAS 3.43",
        "label": "£3.07M+ Revenue"
      },
      {
        "value": "71,478",
        "label": "Purchases"
      }
    ],
    "problem": "Sustaining £895K+ summer spend velocity across 113M+ reach.",
    "strategy": "High-spend prospecting architecture with disciplined kill criteria on underperformers.",
    "creative": "Rapid summer angle testing and fresh UGC/static variations."
  },
  {
    "id": "cs-12",
    "title": "Case Study 12 · Backgammon Galaxy",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "High AOV",
      "Global"
    ],
    "image": "/images/case-studies/cs-12.webp",
    "summary": "Backgammon Galaxy generated $410,825.91 with 2,537 orders across 157,055 sessions (1.45% CR, $159.55 AOV) from Sep 1, 2023 – Apr 30, 2024.",
    "metrics": [
      {
        "value": "$410K+",
        "label": "Total Sales"
      },
      {
        "value": "$159.55",
        "label": "Avg Order Value"
      }
    ],
    "problem": "Converting high-ticket tabletop product buyers profitably across international markets.",
    "strategy": "Value-focused high-AOV funnel with targeted prospecting and trust-building retargeting.",
    "creative": "Craftsmanship showcases and enthusiast community hooks."
  },
  {
    "id": "cs-13",
    "title": "Case Study 13 · Backgammon Galaxy",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "2024 Growth",
      "High AOV"
    ],
    "image": "/images/case-studies/cs-13.webp",
    "summary": "Backgammon Galaxy delivered $277,286.66 in 2024 with 1,733 orders across 134,914 sessions (1.13% CR, $158.12 AOV) from Jan 1 – Aug 9, 2024.",
    "metrics": [
      {
        "value": "$277K+",
        "label": "Total Sales"
      },
      {
        "value": "1,733",
        "label": "Orders"
      }
    ],
    "problem": "Maintaining steady $158+ AOV and conversion efficiency into 2024.",
    "strategy": "Continuous funnel optimization and audience expansion.",
    "creative": "High-intent product storytelling and comparison angles."
  },
  {
    "id": "cs-14",
    "title": "Case Study 14 · The Moss Way",
    "category": "Retention / Email",
    "tags": [
      "Email Campaigns",
      "Retention",
      "UK Brand"
    ],
    "image": "/images/case-studies/cs-14.webp",
    "summary": "The Moss Way generated £15,000+ in attributed email revenue across 15+ targeted email campaigns during Jun – Jul 2024.",
    "metrics": [
      {
        "value": "£15,000+",
        "label": "Email Revenue"
      },
      {
        "value": "15+",
        "label": "Campaigns"
      }
    ],
    "problem": "Monetizing existing subscriber lists without over-discounting.",
    "strategy": "Segmented campaign calendar paired with educational & product-launch sequences.",
    "creative": "Clean editorial email design and benefit-led copywriting."
  },
  {
    "id": "cs-15",
    "title": "Case Study 15 · The Moss Way",
    "category": "Retention / Email",
    "tags": [
      "Retention",
      "39.38% Attributed",
      "LTV"
    ],
    "image": "/images/case-studies/cs-15.webp",
    "summary": "The Moss Way reached £184,647.48 total revenue with £72,717.94 attributed to email (39.38% of total revenue) during Feb 5 – Aug 3, 2024.",
    "metrics": [
      {
        "value": "£184K+",
        "label": "Total Revenue"
      },
      {
        "value": "39.38%",
        "label": "Email Share"
      }
    ],
    "problem": "Building predictable repeat-purchase revenue to boost overall LTV and paid-ad profitability.",
    "strategy": "Automated lifecycle flows (welcome, abandoned cart, post-purchase) + weekly campaigns.",
    "creative": "Trust-led retention sequences driving 39.38% of total store revenue."
  },
  {
    "id": "cs-16",
    "title": "Case Study 16 · AlkaramHome — Dec 2025 Scaling",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Catalog Scaling",
      "Home Textile"
    ],
    "image": "/images/work/alkaram-home/item-01.png",
    "summary": "From Dec 1–29, 2025 across 29 campaigns in AK Home Business, Meta Ads generated 1,655 website purchases at Rs1,454.67 cost per purchase on Rs2,407,481.41 spent, reaching 1,139,014 accounts and 3,546,677 impressions.",
    "metrics": [
      {
        "value": "1,655",
        "label": "Website Purchases"
      },
      {
        "value": "Rs1,454.67",
        "label": "Cost Per Purchase"
      }
    ],
    "problem": "Maintaining efficient acquisition costs while scaling multiple bedding product lines simultaneously during post-11.11 promotional demand.",
    "strategy": "Ran 29 active segmented campaigns separating Mattress Protectors, Mattress Toppers, and Comforters with daily budgets up to Rs6,000.00.",
    "creative": "Deployed catalog sales and 11.11 sale promotional campaigns, led by 11.11 Sale Catalog Mattress Topper V 1 (122 purchases) and Mattress Protector (115 purchases at Rs654.17 CPA)."
  },
  {
    "id": "cs-17",
    "title": "Case Study 17 · AlkaramHome — Lifetime Scale",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Multi-Year Scale",
      "Home Textile"
    ],
    "image": "/images/work/alkaram-home/item-02.png",
    "summary": "Across the maximum range (Nov 29, 2022 – Dec 29, 2025) for 29 campaigns, AK Home Business delivered 13,397 website purchases at Rs965.98 per purchase on Rs12,941,215.45 total spent and 22,286,289 impressions.",
    "metrics": [
      {
        "value": "13,397",
        "label": "Website Purchases"
      },
      {
        "value": "Rs965.98",
        "label": "Avg. Cost Per Purchase"
      }
    ],
    "problem": "Sustaining sub-Rs1,000 purchase efficiency while deploying over Rs12.94M in cumulative Meta ad spend across 3.51M reached accounts.",
    "strategy": "Combined always-on catalog sales campaigns with iterative Comforter and Topper scaling campaigns using both daily and ad set budgets.",
    "creative": "Leveraged high-performing 11.11 sale toppers and mattress protector creatives, hitting 187 purchases at Rs644.66 CPA on the top protector campaign."
  },
  {
    "id": "cs-18",
    "title": "Case Study 18 · SapphireHome — Aug 2025 Sales",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Ecommerce Growth",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-01.jpg",
    "summary": "In Aug 1–31, 2025, SapphireHome recorded Rs 2.54M in total sales (up 4% vs Jul) across 18.6K sessions, 503 orders, and a 2.51% conversion rate.",
    "metrics": [
      {
        "value": "Rs 2.54M",
        "label": "Total Sales (+4%)"
      },
      {
        "value": "503",
        "label": "Orders"
      }
    ],
    "problem": "Sessions dipped 7% and orders declined 9% compared to July 2025, creating pressure to protect monthly revenue.",
    "strategy": "Preserved higher-value order capture across all channels, driving a 4% lift in total sales despite slightly lower session volume.",
    "creative": "Maintained mid-month conversion spikes around Aug 13 and Aug 19–22 with consistent 2.51% storefront conversion efficiency."
  },
  {
    "id": "cs-19",
    "title": "Case Study 19 · SapphireHome — Dec 2025 Surge",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Year-End Peak",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-02.jpg",
    "summary": "For Dec 1–31, 2025, Shopify Analytics shows Rs 3.79M in total sales (+35% vs Nov) from 27.9K sessions (+15%), 639 orders (+16%), and a 2.17% conversion rate.",
    "metrics": [
      {
        "value": "Rs 3.79M",
        "label": "Total Sales (+35%)"
      },
      {
        "value": "639",
        "label": "Orders (+16%)"
      }
    ],
    "problem": "Recovering order momentum and top-line sales after a softer November period while conversion rate edged down 1.5%.",
    "strategy": "Expanded cross-channel traffic by 15% to 27.9K sessions, converting winter demand into 639 total orders.",
    "creative": "Capitalized on late-December promotional peaks around Dec 16 and Dec 27 to outperform November revenue trajectory."
  },
  {
    "id": "cs-20",
    "title": "Case Study 20 · SapphireHome — Jan 2026 Scale",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Revenue Breakout",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-03.jpg",
    "summary": "In Jan 1–31, 2026, total sales climbed 77% month-over-month to Rs 6.71M across 49.5K sessions (+77%), 1,151 orders (+80%), and a 2.23% conversion rate (+3%).",
    "metrics": [
      {
        "value": "Rs 6.71M",
        "label": "Total Sales (+77%)"
      },
      {
        "value": "1,151",
        "label": "Orders (+80%)"
      }
    ],
    "problem": "Scaling traffic sharply from December 27.9K sessions without sacrificing storefront conversion rate.",
    "strategy": "Drove a 77% surge in qualified sessions across all channels while lifting conversion rate by 3% to 2.23%.",
    "creative": "Sustained steady high-intent shopping volume throughout January, pushing order volume above 1,150 orders."
  },
  {
    "id": "cs-21",
    "title": "Case Study 21 · SapphireHome — Jul 2025 Ramp",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Launch Scale",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-04.jpg",
    "summary": "During Jul 1–31, 2025, gross sales surged 524% to Rs 2.6M on 20K sessions (+442%), 552 orders (+463%), and a 2.63% conversion rate (+3%).",
    "metrics": [
      {
        "value": "Rs 2.6M",
        "label": "Gross Sales (+524%)"
      },
      {
        "value": "2.63%",
        "label": "Conversion Rate"
      }
    ],
    "problem": "Transitioning from a partial launch month in late June into full-month ecommerce scale.",
    "strategy": "Ramped multi-channel acquisition to 20K sessions for the first full month, lifting orders by 463%.",
    "creative": "Achieved strong early-July and late-July purchase waves while maintaining a 2.63% conversion rate."
  },
  {
    "id": "cs-22",
    "title": "Case Study 22 · SapphireHome — Jun 2025 Launch",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Store Launch",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-05.jpg",
    "summary": "In Jun 1–30, 2025 (with activity starting around Jun 20), the store logged 3,694 sessions, Rs 417.9K in gross sales, 98 orders, and a 2.57% conversion rate.",
    "metrics": [
      {
        "value": "Rs 417.9K",
        "label": "Gross Sales"
      },
      {
        "value": "98",
        "label": "Orders"
      }
    ],
    "problem": "Establishing initial traffic and purchase validation from zero baseline during the final ten days of June.",
    "strategy": "Activated storefront tracking and initial acquisition channels from Jun 20 onward, generating immediate order traction.",
    "creative": "Validated product-market fit out of the gate with a 2.57% conversion rate across the first 3,694 sessions."
  },
  {
    "id": "cs-23",
    "title": "Case Study 23 · SapphireHome — Nov 2025 Baseline",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Retention",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-06.jpg",
    "summary": "In Nov 1–30, 2025, SapphireHome generated Rs 2.68M in total sales (down 22% vs Oct) across 23.3K sessions (-13%), 530 orders (-21%), and a 2.2% conversion rate.",
    "metrics": [
      {
        "value": "Rs 2.68M",
        "label": "Total Sales"
      },
      {
        "value": "530",
        "label": "Orders"
      }
    ],
    "problem": "Navigating a 13% dip in sessions and 9% drop in conversion rate compared to October higher volume.",
    "strategy": "Maintained over 23K monthly sessions and steady daily order flow ahead of the December recovery push.",
    "creative": "Focused on stabilizing mid-month and late-month conversion consistency around a 2.2% baseline."
  },
  {
    "id": "cs-24",
    "title": "Case Study 24 · SapphireHome — Oct 2025 Growth",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Traffic Growth",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-07.jpg",
    "summary": "For Oct 1–31, 2025, total sales rose 11% to Rs 3.59M with 27.4K sessions (+16%), 700 orders (+5%), and a 2.44% conversion rate (-9% vs Sep).",
    "metrics": [
      {
        "value": "Rs 3.59M",
        "label": "Total Sales (+11%)"
      },
      {
        "value": "700",
        "label": "Orders (+5%)"
      }
    ],
    "problem": "Expanding top-of-funnel volume beyond September 23.3K sessions while preventing sharp conversion dilution.",
    "strategy": "Increased all-channel sessions by 16% to 27.4K, pushing monthly order count to 700.",
    "creative": "Drove strong mid-month demand spikes around Oct 10–11 to lock in an 11% revenue increase."
  },
  {
    "id": "cs-25",
    "title": "Case Study 25 · SapphireHome — Sep 2025 Momentum",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Conversion Lift",
      "Home Textile"
    ],
    "image": "/images/work/sapphire-home/item-08.jpg",
    "summary": "In Sep 1–30, 2025, total sales increased 33% to Rs 3.22M from 23.3K sessions (+30%), 667 orders (+39%), and a 2.7% conversion rate (+9%).",
    "metrics": [
      {
        "value": "Rs 3.22M",
        "label": "Total Sales (+33%)"
      },
      {
        "value": "2.7%",
        "label": "Conversion Rate (+9%)"
      }
    ],
    "problem": "Reversing August slight order dip and lifting store conversion rate back above 2.5%.",
    "strategy": "Scaled sessions by 30% while simultaneously improving traffic quality to raise conversion rate by 9%.",
    "creative": "Sustained consistent multi-peak performance across September (Sep 7, 9, 12, 23, 26), yielding 39% order growth."
  },
  {
    "id": "cs-26",
    "title": "Case Study 26 · SoleGlam — Dec 2024 Sales",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Footwear",
      "Holiday Sales"
    ],
    "image": "/images/work/sole-glam/item-01.jpg",
    "summary": "From Dec 1–31, 2024, SoleGlam recorded Rs 1.19M in gross sales (+3% vs Nov) across 14.7K sessions (-8%), 326 orders (-9%), and a 2.01% conversion rate with 15 live visitors.",
    "metrics": [
      {
        "value": "Rs 1.19M",
        "label": "Gross Sales (+3%)"
      },
      {
        "value": "326",
        "label": "Orders"
      }
    ],
    "problem": "Sessions fell 8% from November, threatening December revenue totals during mid-month troughs.",
    "strategy": "Focused on higher-value basket capture in the second half of December, lifting gross sales 3% despite fewer orders.",
    "creative": "Captured late-December shopping surges from Dec 18 through Dec 29, peaking sharply around Dec 22."
  },
  {
    "id": "cs-27",
    "title": "Case Study 27 · SoleGlam — Nov 2024 Efficiency",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Footwear",
      "CVR Optimization"
    ],
    "image": "/images/work/sole-glam/item-02.jpg",
    "summary": "In Nov 1–30, 2024, SoleGlam achieved Rs 1.13M in gross sales on 15.5K sessions and 351 orders, lifting conversion rate by 32% to 2.12% despite a 48% session drop from October.",
    "metrics": [
      {
        "value": "Rs 1.13M",
        "label": "Gross Sales"
      },
      {
        "value": "2.12%",
        "label": "Conversion Rate (+32%)"
      }
    ],
    "problem": "Traffic dropped 48% compared to October peak, risking a steep decline in order volume.",
    "strategy": "Prioritized high-intent traffic quality over raw volume, driving a 32% improvement in conversion rate.",
    "creative": "Stabilized daily order flow at 351 orders with 15 live visitors and 50+ orders queued for fulfillment."
  },
  {
    "id": "cs-28",
    "title": "Case Study 28 · SoleGlam — Jan 2025 Retention",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Footwear",
      "Post-Holiday"
    ],
    "image": "/images/work/sole-glam/item-03.jpg",
    "summary": "Between Jan 1–30, 2025, SoleGlam posted Rs 858.7K in gross sales across 10.9K sessions (-24%) and 238 orders (-25%), while raising conversion rate 3% to 2.06%.",
    "metrics": [
      {
        "value": "Rs 858.7K",
        "label": "Gross Sales"
      },
      {
        "value": "2.06%",
        "label": "Conversion Rate (+3%)"
      }
    ],
    "problem": "Managing the post-December seasonal cooldown where sessions and orders contracted by 24–25%.",
    "strategy": "Protected conversion efficiency above 2.0% and re-accelerated traffic in the final third of January.",
    "creative": "Generated a late-month rebound from Jan 21–30 that outperformed the prior period late-December curve."
  },
  {
    "id": "cs-29",
    "title": "Case Study 29 · SoleGlam — Jan Rolling Window",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Footwear",
      "Storefront CVR"
    ],
    "image": "/images/work/sole-glam/item-04.jpg",
    "summary": "Over Dec 31, 2024 – Jan 31, 2025, SoleGlam generated Rs 966K in gross sales from 12.2K sessions (-17%) and 269 orders (-19%), with conversion rate up 4% to 2.11%.",
    "metrics": [
      {
        "value": "Rs 966K",
        "label": "Gross Sales"
      },
      {
        "value": "2.11%",
        "label": "Conversion Rate (+4%)"
      }
    ],
    "problem": "Soft mid-month session volume between Jan 7 and Jan 19 pulled overall 32-day traffic down 17%.",
    "strategy": "Concentrated conversion optimization and late-month traffic recovery to lift conversion rate 4% above the prior period.",
    "creative": "Anchored monthly sales near Rs 1M via strong late-January momentum around Jan 22 and Jan 31."
  },
  {
    "id": "cs-30",
    "title": "Case Study 30 · NuveBrand UAE — Feb MTD Scale",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UAE Market",
      "Traffic Surge"
    ],
    "image": "/images/work/nuvebrand-uae/item-01.jpg",
    "summary": "In the Feb 1–15, 2026 month-to-date view, NuveBrand UAE generated AED 5,074 in gross sales from 937 sessions (+2.5K% vs Jan 1–15), 36 orders, and a 0.42% conversion rate.",
    "metrics": [
      {
        "value": "AED 5,074",
        "label": "Gross Sales"
      },
      {
        "value": "937",
        "label": "Sessions (+2.5K%)"
      }
    ],
    "problem": "Launching traffic acquisition in the UAE market from a near-zero January baseline while conversion rate remained below 0.5%.",
    "strategy": "Scaled early-month sessions by over 2.5K% across all channels to build initial UAE storefront order velocity.",
    "creative": "Generated consistent multi-wave session peaks on Feb 1, Feb 6, and Feb 12 to reach 36 orders mid-month."
  },
  {
    "id": "cs-31",
    "title": "Case Study 31 · NuveBrand UAE — Early Feb Launch",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UAE Market",
      "Order Traction"
    ],
    "image": "/images/work/nuvebrand-uae/item-02.jpg",
    "summary": "From Feb 1–12, 2026 (month-to-date), Shopify Analytics recorded AED 4,399.56 in gross sales across 705 sessions, 31 orders, and a 0.56% conversion rate.",
    "metrics": [
      {
        "value": "AED 4,399.56",
        "label": "Gross Sales"
      },
      {
        "value": "31",
        "label": "Orders"
      }
    ],
    "problem": "Establishing initial daily sales cadence in the UAE after virtually flat January baseline traffic.",
    "strategy": "Ramped consistent daily sessions above zero from Feb 1 onward, converting 31 orders in the first 11–12 days.",
    "creative": "Achieved a 0.56% early conversion rate with steady gross sales waves around Feb 1, Feb 6, and Feb 8."
  },
  {
    "id": "cs-32",
    "title": "Case Study 32 · NuveBrand UAE — 7-Day Breakout",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UAE Market",
      "7-Day Growth"
    ],
    "image": "/images/work/nuvebrand-uae/item-03.jpg",
    "summary": "Over the last 7 days (Feb 1–8, 2026 vs Jan 24–31), NuveBrand UAE grew total sales by 188% to AED 2,299.77, with 397 sessions (+70%), 24 orders (+167%), and a 0.5% conversion rate.",
    "metrics": [
      {
        "value": "AED 2,299.77",
        "label": "Total Sales (+188%)"
      },
      {
        "value": "24",
        "label": "Orders (+167%)"
      }
    ],
    "problem": "Accelerating weekly order output from late January minimal baseline volume.",
    "strategy": "Increased 7-day sessions by 70% to 397, translating higher-intent visits into 167% order growth.",
    "creative": "Peaked near AED 600 in daily sales on Feb 6 to nearly triple prior-week revenue."
  },
  {
    "id": "cs-33",
    "title": "Case Study 33 · ENS Wear — Aug 2026 ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Apparel",
      "High ROAS"
    ],
    "image": "/images/work/ens-wears/item-01.png",
    "summary": "In Aug 1–31, 2026 across 4 filtered campaigns, ENS Wear achieved 1,970 website purchases at Rs1,103.64 cost per purchase and a blended 7.93 ROAS with a 100 Opportunity score.",
    "metrics": [
      {
        "value": "1,970",
        "label": "Website Purchases"
      },
      {
        "value": "7.93x",
        "label": "Results ROAS"
      }
    ],
    "problem": "Balancing scale across men and women apparel lines where Advantage+ Mens CPA rose above Rs1,000.",
    "strategy": "Segmented 4 core campaigns—CBO Mix (8.78 ROAS), Mesti Five Treasure (11.87 ROAS), Mesti AWQ (6.48 ROAS), and Mens ADV+ (4.59 ROAS)—under 7-day click attribution.",
    "creative": "Anchored volume with Mens | ADV+ (618 purchases) and efficiency with Mesti | Five Treasure (527 purchases at Rs852.89 CPA)."
  },
  {
    "id": "cs-34",
    "title": "Case Study 34 · ENS Wear — Sep 2026 10.12x ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Apparel",
      "ROAS Scale"
    ],
    "image": "/images/work/ens-wears/item-02.png",
    "summary": "From Sep 1–30, 2026 across 4 campaigns, ENS Wear delivered 1,808 website purchases while reducing CPA to Rs928.82 and lifting blended ROAS to 10.12.",
    "metrics": [
      {
        "value": "10.12x",
        "label": "Results ROAS"
      },
      {
        "value": "Rs928.82",
        "label": "Cost Per Purchase"
      }
    ],
    "problem": "Improving overall return on ad spend above August 7.93x while lowering blended acquisition cost below Rs1,000.",
    "strategy": "Shifted efficiency toward CBO | MIX | RECENT PURCHASE EX (492 purchases at Rs711.77 CPA, 13.78 ROAS) and Mesti | Five Treasure (18.87 ROAS).",
    "creative": "Paired exclusion-based CBO retargeting/mix creatives with Five Treasure collections to achieve an 18.87x peak campaign ROAS."
  },
  {
    "id": "cs-35",
    "title": "Case Study 35 · ENS Wear — Sep Campaign Mix",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Apparel",
      "CBO & ADV+"
    ],
    "image": "/images/work/ens-wears/item-03.png",
    "summary": "The Sep 1–30, 2026 campaign breakdown shows 1,808 total website purchases at Rs928.82 CPA and 10.12 ROAS across four campaigns, led by 18.87 ROAS on Mesti | Five Treasure.",
    "metrics": [
      {
        "value": "1,808",
        "label": "Website Purchases"
      },
      {
        "value": "18.87x",
        "label": "Top Campaign ROAS"
      }
    ],
    "problem": "Preventing higher-CPA campaigns like Mesti | AWQ (3.48 ROAS) and Mens | ADV+ (Rs1,203.56 CPA) from eroding blended profitability.",
    "strategy": "Balanced high-volume Mens Advantage+ prospecting (580 purchases) with high-margin CBO Mix and Five Treasure campaigns.",
    "creative": "Kept 100 Opportunity score account hygiene with distinct collection-led messaging across all four segmented campaigns."
  },
  {
    "id": "cs-36",
    "title": "Case Study 36 · Mestiza Glow — 16K+ Purchases",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "UAE Ecommerce",
      "ASC+ Scaling"
    ],
    "image": "/images/work/mestiza-glow/item-01.png",
    "summary": "From Feb 1 – Nov 30, 2026 across 4 campaigns, Mestiza Glow generated 16,041 website purchases at AED 10.10 average CPA and 9.54 average Purchase ROAS.",
    "metrics": [
      {
        "value": "16,041",
        "label": "Website Purchases"
      },
      {
        "value": "9.54x",
        "label": "Avg. Purchase ROAS"
      }
    ],
    "problem": "Scaling multiple hero home and personal care SKUs to over 16,000 orders without letting CPA drift above AED 12.",
    "strategy": "Ran 4 dedicated product scaling campaigns (including ASC+ Twist Mop and Auction Scaling) under 7-day click attribution with an 88 Opportunity score.",
    "creative": "Scaled Mestiza Glow | Scaling | Purchase | Auction to 5,172 purchases at AED 8.91 CPA and 12.09 ROAS alongside Twist Mop (4,189 purchases, 10.18 ROAS)."
  },
  {
    "id": "cs-37",
    "title": "Case Study 37 · Novelloa — Sep 2026 Launch",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Beauty & Fragrance",
      "UAE Ads"
    ],
    "image": "/images/work/novelloa-meta-ads/item-01.png",
    "summary": "In Sep 1–30, 2026 across 2 active campaigns, Novelloa generated 341 website purchases at AED 11.76 cost per purchase, reaching 280,565 Meta accounts.",
    "metrics": [
      {
        "value": "341",
        "label": "Website Purchases"
      },
      {
        "value": "AED 11.76",
        "label": "Cost Per Purchase"
      }
    ],
    "problem": "Launching two distinct product lines—collagen skincare and perfume—with initial CPA at AED 14.11 on Manee Gluta Collagen Pink.",
    "strategy": "Ran separate active sales campaigns for Manee Gluta Collagen Pink (101 purchases) and Al Aqeeq Laheeb Perfume | Sales (240 purchases at AED 9.41 CPA).",
    "creative": "Used product-specific sales creatives across 280.5K reached accounts to establish baseline purchase conversion."
  },
  {
    "id": "cs-38",
    "title": "Case Study 38 · Novelloa — Oct 2026 Expansion",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Beauty & Fragrance",
      "CPA Drop"
    ],
    "image": "/images/work/novelloa-meta-ads/item-02.png",
    "summary": "In Oct 1–31, 2026, Novelloa scaled its 2 active campaigns to 626 website purchases (+84% vs Sep) while lowering blended CPA to AED 11.41 across 606,200 accounts reached.",
    "metrics": [
      {
        "value": "626",
        "label": "Website Purchases"
      },
      {
        "value": "AED 11.41",
        "label": "Cost Per Purchase"
      }
    ],
    "problem": "Increasing purchase volume across both campaigns when perfume CPA moved from AED 9.41 to AED 13.41.",
    "strategy": "Scaled reach more than 2x to 606,200 accounts while optimizing Manee Gluta Collagen Pink CPA down from AED 14.11 to AED 9.41 (273 purchases).",
    "creative": "Balanced dual-product creative delivery so collagen scaling offset perfume CPA fluctuation."
  },
  {
    "id": "cs-39",
    "title": "Case Study 39 · Novelloa — Nov 2026 Peak",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Beauty & Fragrance",
      "Q4 Scaling"
    ],
    "image": "/images/work/novelloa-meta-ads/item-03.png",
    "summary": "In Nov 1–30, 2026, Novelloa reached 854 website purchases at an improved AED 10.41 CPA across 884,964 Meta accounts reached, led by AED 6.41 CPA on Manee Gluta Collagen Pink.",
    "metrics": [
      {
        "value": "854",
        "label": "Website Purchases"
      },
      {
        "value": "AED 10.41",
        "label": "Cost Per Purchase"
      }
    ],
    "problem": "Driving November Q4 volume growth without letting rising perfume CPA (AED 14.41) inflate blended acquisition costs.",
    "strategy": "Expanded reach to 884,964 accounts while cutting Manee Gluta Collagen Pink CPA to AED 6.41 for 373 purchases.",
    "creative": "Sustained high-volume sales creative on Al Aqeeq Laheeb Perfume | Sales (481 purchases) alongside efficient collagen ads."
  },
  {
    "id": "cs-40",
    "title": "Case Study 40 · Novelloa — Q4 Cumulative Ads",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Beauty & Fragrance",
      "Full Funnel"
    ],
    "image": "/images/work/novelloa-meta-ads/item-04.png",
    "summary": "From Sep 1 – Dec 15, 2026, Novelloa 2 active campaigns generated 2,265 website purchases at AED 11.21 average CPA and 2,088,085 Meta accounts reached.",
    "metrics": [
      {
        "value": "2,265",
        "label": "Website Purchases"
      },
      {
        "value": "2.08M",
        "label": "Accounts Reached"
      }
    ],
    "problem": "Maintaining stable sub-AED 12 blended CPA over 3.5 months of continuous scaling past 2 million reached users.",
    "strategy": "Maintained two always-on sales campaigns with 7-day click attribution, generating 1,329 perfume purchases (AED 12.48 CPA) and 936 collagen purchases (AED 9.98 CPA).",
    "creative": "Used dedicated hero-product creatives per campaign, driving downward CPA trend arrows on both active lines."
  },
  {
    "id": "cs-41",
    "title": "Case Study 41 · Novelloa — Sep 2026 Storefront",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UAE Ecommerce",
      "Growth Breakout"
    ],
    "image": "/images/work/novelloa-shopify/item-01.png",
    "summary": "In Sep 1–30, 2026, Novelloa Shopify store recorded AED 26,172 in total sales (+769%), 22,564 sessions (+854%), 341 orders (+610%), and a 1.51% conversion rate (+215%).",
    "metrics": [
      {
        "value": "AED 26,172",
        "label": "Total Sales (+769%)"
      },
      {
        "value": "341",
        "label": "Orders (+610%)"
      }
    ],
    "problem": "Scaling a low-traffic storefront into consistent multi-hundred monthly order volume.",
    "strategy": "Increased all-channel sessions by 854% to 22,564 while simultaneously lifting conversion rate by 215% to 1.51%.",
    "creative": "Aligned storefront merchandising with active Meta sales campaigns, matching the 341 order count."
  },
  {
    "id": "cs-42",
    "title": "Case Study 42 · Novelloa — Oct 2026 Scale",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UAE Ecommerce",
      "Order Growth"
    ],
    "image": "/images/work/novelloa-shopify/item-02.png",
    "summary": "In Oct 1–31, 2026, Novelloa grew to AED 33,352 in total sales (+769%), 38,289 sessions (+854%), 641 orders (+610%), and a 1.67% conversion rate (+214%).",
    "metrics": [
      {
        "value": "AED 33,352",
        "label": "Total Sales (+769%)"
      },
      {
        "value": "641",
        "label": "Orders (+610%)"
      }
    ],
    "problem": "Converting a steep jump in traffic from 22.5K to 38.2K sessions without losing checkout efficiency.",
    "strategy": "Expanded all-channel sessions to 38,289 while improving conversion rate from 1.51% in September to 1.67%.",
    "creative": "Supported dual fragrance and collagen ad demand with high-converting product pages that lifted orders 88% month-over-month."
  },
  {
    "id": "cs-43",
    "title": "Case Study 43 · Novelloa — Nov 2026 Surge",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UAE Ecommerce",
      "2.20% CVR"
    ],
    "image": "/images/work/novelloa-shopify/item-03.png",
    "summary": "In Nov 1–30, 2026, Novelloa hit AED 55,059 in total sales (+384%), 39,984 sessions (+441%), 880 orders (+338%), and a 2.20% conversion rate with 41 live visitors.",
    "metrics": [
      {
        "value": "AED 55,059",
        "label": "Total Sales (+384%)"
      },
      {
        "value": "2.20%",
        "label": "Conversion Rate"
      }
    ],
    "problem": "Increasing average revenue per session when traffic growth plateaued near 40K monthly sessions.",
    "strategy": "Lifted storefront conversion rate to 2.20% (up from 1.67% in Oct), driving 880 orders and AED 55K+ in sales.",
    "creative": "Captured peak Q4 buying intent with 41 live visitors and stronger add-to-cart conversion across hero SKUs."
  },
  {
    "id": "cs-44",
    "title": "Case Study 44 · Novelloa — Q4 Cumulative Store",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UAE Ecommerce",
      "Q4 Summary"
    ],
    "image": "/images/work/novelloa-shopify/item-04.png",
    "summary": "Across Sep 1 – Dec 15, 2026, Novelloa generated AED 144,583 in total sales (+384%) from 100,837 sessions (+441%), 2,290 orders (+338%), and a 1.79% conversion rate.",
    "metrics": [
      {
        "value": "AED 144,583",
        "label": "Total Sales (+384%)"
      },
      {
        "value": "2,290",
        "label": "Orders (+338%)"
      }
    ],
    "problem": "Sustaining 3.5-month hyper-growth above 100K sessions without conversion fatigue.",
    "strategy": "Scaled all-channel traffic by 441% to 100,837 sessions while keeping conversion rate at 1.79% across 2,290 orders.",
    "creative": "Delivered continuous revenue compounding from AED 26K in September to AED 144.5K cumulative by mid-December."
  },
  {
    "id": "cs-45",
    "title": "Case Study 45 · Velvry — Sanborn Product Scale",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Skincare",
      "4.38x ROAS"
    ],
    "image": "/images/work/velvry/item-01.png",
    "summary": "Filtering 94 sanborn Sales campaigns (Oct 24, 2023 – Nov 24, 2026), Velvry New (SkinOasis) generated 3,150 website purchases at 4.38 ROAS and Rs712.76 CPA on Rs2,245,191.07 spent.",
    "metrics": [
      {
        "value": "3,150",
        "label": "Website Purchases"
      },
      {
        "value": "4.38x",
        "label": "Results ROAS"
      }
    ],
    "problem": "Scaling a single hero product line (Sanborn) across 94 campaigns without frequency saturation (4.84 frequency).",
    "strategy": "Tested and scaled regional and CBO structures at Rs5,000 daily budgets, reaching 1,439,792 Meta accounts.",
    "creative": "Led by Sanborn | T-6 | Arbab | 5.02.26 (795 purchases, 5.39 ROAS, Rs470.13 CPA) and W-Karachi (627 purchases, 5.21 ROAS)."
  },
  {
    "id": "cs-46",
    "title": "Case Study 46 · Velvry — 185 Campaigns Total",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Skincare",
      "Account Scale"
    ],
    "image": "/images/work/velvry/item-02.png",
    "summary": "Across all 185 Sales campaigns in Velvry New (SkinOasis), Meta Ads delivered 4,041 website purchases at 4.23 ROAS and Rs738.76 CPA on Rs2,985,330.18 total spent.",
    "metrics": [
      {
        "value": "4,041",
        "label": "Website Purchases"
      },
      {
        "value": "Rs2.98M",
        "label": "Total Spent"
      }
    ],
    "problem": "Maintaining account-wide 4x+ ROAS across nearly Rs3M in spend and 185 total sales campaigns.",
    "strategy": "Combined core Sanborn winners with post-audit CBO rebuilds (CBO | AFTER - AUDIT, 159 purchases at 4.18 ROAS and Rs644.69 CPA).",
    "creative": "Reached 1,585,576 Meta accounts at 5.45 frequency while keeping blended CPA tightly controlled at Rs738.76."
  },
  {
    "id": "cs-47",
    "title": "Case Study 47 · Velvry — Top Ad Creatives",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Creative Testing",
      "Video Ads"
    ],
    "image": "/images/work/velvry/item-03.png",
    "summary": "At the Ads level across 200 Sales ads in Velvry New (SkinOasis), top creatives drove 3,992 website purchases at 4.23 ROAS and Rs739.89 CPA across 1,578,704 reached accounts.",
    "metrics": [
      {
        "value": "3,992",
        "label": "Website Purchases"
      },
      {
        "value": "5.39x",
        "label": "Top Ad ROAS"
      }
    ],
    "problem": "Identifying which specific ad formats sustain 4.5x–5.4x ROAS when scaling past 5.42 frequency.",
    "strategy": "Audited 200 ad-level assets under 7-day click attribution to isolate top-converting single-product and UGC video winners.",
    "creative": "SINGLE - CREATIVE led with 795 purchases at 5.39 ROAS (Rs470.13 CPA), followed by Vid-Arbab with 627 purchases at 5.21 ROAS."
  },
  {
    "id": "cs-48",
    "title": "Case Study 48 · Scaling Account — Aug 2025 Volume",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Campaign Scaling",
      "7.46M Impr."
    ],
    "image": "/images/work/others/item-01.webp",
    "summary": "In Aug 1–31, 2025 across 351 campaigns, this Meta Ads account delivered 7,460,719 impressions and 1,775,244 reach across tiered scaling, creative testing, and retargeting CBO campaigns.",
    "metrics": [
      {
        "value": "7.46M",
        "label": "Impressions"
      },
      {
        "value": "1.77M",
        "label": "Reach"
      }
    ],
    "problem": "Structuring high-volume monthly scaling across hundreds of historical campaigns without audience overlap.",
    "strategy": "Separated Creative Testing Campaign (42 purchases) from 1st, 2nd, and 3rd Scaling Campaigns plus a Rs2,000/day Retargeting CBO.",
    "creative": "Graduated tested winners into three progressive scaling campaigns generating 395, 1,144, and 495 website purchases in August."
  },
  {
    "id": "cs-49",
    "title": "Case Study 49 · 2nd Scaling Campaign — 1,144 Orders",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Hero Campaign",
      "1,144 Purchases"
    ],
    "image": "/images/work/others/item-02.webp",
    "summary": "Filtered to the single 2nd Scaling Campaign for Aug 1–31, 2025, Meta Ads generated 1,144 website purchases from 1,638,501 reach and 5,113,982 impressions.",
    "metrics": [
      {
        "value": "1,144",
        "label": "Website Purchases"
      },
      {
        "value": "5.11M",
        "label": "Impressions"
      }
    ],
    "problem": "Concentrating scale into a single breakout campaign capable of handling over 5 million monthly impressions.",
    "strategy": "Isolated the 2nd Scaling Campaign with ad-set-level bidding to capture over 1.63M unique accounts in one month.",
    "creative": "Sustained high conversion velocity across 5.11M impressions to deliver 1,144 purchases from a single scaling structure."
  },
  {
    "id": "cs-50",
    "title": "Case Study 50 · Fresh Face Medspa — Lead Gen",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Medspa Leads",
      "Cost Control"
    ],
    "image": "/images/work/others/item-03.jpg",
    "summary": "Across 25 campaigns (Jun 21, 2022 – Jul 21, 2025), Fresh Face Medspa generated 181 Meta leads at $6.42 per lead on CBO-Leads-Cost-Control ($1,162.83 spent) and 1,145 profile visits at $0.12.",
    "metrics": [
      {
        "value": "$6.42",
        "label": "Best Lead CPL (181 Leads)"
      },
      {
        "value": "12.01%",
        "label": "Top Offer CTR"
      }
    ],
    "problem": "Controlling lead acquisition costs in a competitive local medspa market where older campaigns ran $10–$29.73 per lead.",
    "strategy": "Implemented CBO cost-control lead campaigns alongside high-CTR creative offer and video campaigns.",
    "creative": "Paired Jun-Creative-Offer-Meta (12.01% CTR, $0.12 per visit) and 30-Jun-Video (4.59% CTR) to pull Meta lead CPL down to $6.42."
  },
  {
    "id": "cs-51",
    "title": "Case Study 51 · Mikaal Garments — Apparel Sales",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Apparel",
      "Advantage+ Shopping"
    ],
    "image": "/images/work/others/item-04.jpg",
    "summary": "Across 28 campaigns (Jun 21, 2022 – Jul 21, 2025) with a 97 Opportunity score, Mikaal Garments drove 2,127 website purchases at Rs177.12 CPA on Frill Frock and 1,685 purchases at Rs249.43 CPA on Advantage+ Shopping.",
    "metrics": [
      {
        "value": "2,127",
        "label": "Top Campaign Purchases"
      },
      {
        "value": "Rs177.12",
        "label": "Best Purchase CPA"
      }
    ],
    "problem": "Scaling low-ticket women and kids apparel profitably across website checkout and messaging funnels.",
    "strategy": "Combined dedicated product shopping campaigns, Advantage+ Shopping (Rs420,293.55 spent), and Rs500/day messaging campaigns.",
    "creative": "Drove massive reach (777K on Frill Frock, 693K on Advantage+ ACE) plus 6,329 link clicks at Rs0.96 CPC for top-of-funnel volume."
  },
  {
    "id": "cs-52",
    "title": "Case Study 52 · Shopify Payout — $80.0K Deposited",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Payout"
    ],
    "image": "/images/work/international/item-01.jpg",
    "summary": "Shopify Payments payout details dated Sep 8, 2026 showing $80,031.23 deposited to a Chase bank account (.....0927), with $20.07 in charges and -$0.94 in fees shown in the summary.",
    "metrics": [
      {
        "value": "$80,031.23",
        "label": "Deposited Payout"
      },
      {
        "value": "Sep 8, 2026",
        "label": "Payout Date"
      }
    ],
    "problem": "Managing high-volume international settlement cash flow cleanly into a primary US Chase checking account.",
    "strategy": "Consolidated multi-order Shopify Payments revenue into scheduled bank payouts with transparent fee reconciliation.",
    "creative": "High-trust checkout and payment processing experience supporting seamless card settlement."
  },
  {
    "id": "cs-53",
    "title": "Case Study 53 · Meta Ads — Up to 2.98x ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "International",
      "ROAS"
    ],
    "image": "/images/work/international/item-02.png",
    "summary": "Meta Ads reporting table across five rows showing 20 to 58 website purchases, $14.61 to $20.09 USD cost per purchase, 2.23 to 2.98 payment completion ROAS, and 85 to 296 website adds to cart.",
    "metrics": [
      {
        "value": "2.98",
        "label": "Peak ROAS"
      },
      {
        "value": "$14.61 USD",
        "label": "Lowest CPP"
      }
    ],
    "problem": "Maintaining profitable cost per purchase while scaling conversion volume across multiple active ad sets.",
    "strategy": "Allocated spend across top-performing ad sets achieving 2.23 to 2.98 ROAS and strong add-to-cart volume up to 296.",
    "creative": "Direct-response ad creatives driving consistent add-to-cart intent and completed website purchases."
  },
  {
    "id": "cs-54",
    "title": "Case Study 54 · Shopify Store — A$1.0M Sales",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Australia",
      "Revenue Scale"
    ],
    "image": "/images/work/international/item-03.webp",
    "summary": "Shopify analytics for Aug 7, 2025–Aug 7, 2026 displaying A$1,000,025.32 in total sales across 328.2K sessions, scaling past A$150K per month after December 2025.",
    "metrics": [
      {
        "value": "A$1,000,025.32",
        "label": "Total Sales"
      },
      {
        "value": "328.2K",
        "label": "Sessions"
      }
    ],
    "problem": "Breaking out of low baseline sales prior to December 2025 to sustain six-figure monthly revenue in AUD.",
    "strategy": "Scaled store traffic to 328.2K sessions and maintained A$100K–A$150K+ monthly velocity from early 2026 onward.",
    "creative": "Conversion-focused storefront and promotional funnel built to sustain year-round Australian e-commerce demand."
  },
  {
    "id": "cs-55",
    "title": "Case Study 55 · Shopify Store — $8,054 Today",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Daily Scale"
    ],
    "image": "/images/work/international/item-04.png",
    "summary": "Shopify Today overview showing $8,054 in total sales (+16K%), 180 orders (+17.9K%), 15.9K sessions (+13.2K%), a 1.12% conversion rate (+35%), and 56 live visitors.",
    "metrics": [
      {
        "value": "$8,054",
        "label": "Today Sales"
      },
      {
        "value": "180",
        "label": "Orders Today"
      }
    ],
    "problem": "Capturing high-velocity intraday traffic surges without sacrificing storefront conversion efficiency.",
    "strategy": "Drove 15.9K single-day sessions across all channels while lifting conversion rate by 35% to 1.12%.",
    "creative": "Streamlined product landing experience converting live visitor spikes into 180 same-day orders."
  },
  {
    "id": "cs-56",
    "title": "Case Study 56 · Shopify Store — $5,126 Today",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Daily Sales"
    ],
    "image": "/images/work/international/item-05.webp",
    "summary": "Shopify Today mobile view reporting $5,126.93 in total sales (+3.9K%), 91 orders (+9K%), a 0.65% conversion rate (+87%), and 63 active visitors with hourly peaks near $600.",
    "metrics": [
      {
        "value": "$5,126.93",
        "label": "Total Sales"
      },
      {
        "value": "91",
        "label": "Orders"
      }
    ],
    "problem": "Accelerating daily order volume from minimal baseline activity while improving mobile conversion rate.",
    "strategy": "Sustained multi-peak intraday traffic between 10:00 AM and 8:00 PM to generate +3.9K% sales growth.",
    "creative": "High-intent storefront messaging lifting conversion rate by 87% across 63 concurrent visitors."
  },
  {
    "id": "cs-57",
    "title": "Case Study 57 · Shopify Store — $7,375 Today",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Conversion"
    ],
    "image": "/images/work/international/item-06.png",
    "summary": "Shopify Today analytics showing $7,375 in total sales (+14.7K%), 165 orders (+16.4K%), 14.8K sessions (+9.1K%), a 1.1% conversion rate (+78%), and 76 live visitors.",
    "metrics": [
      {
        "value": "$7,375",
        "label": "Today Sales"
      },
      {
        "value": "165",
        "label": "Orders"
      }
    ],
    "problem": "Scaling daily session volume rapidly while keeping checkout conversion above 1%.",
    "strategy": "Expanded all-channel traffic to 14.8K sessions while driving a +78% improvement in conversion rate.",
    "creative": "Optimized product offer and checkout flow supporting 76 live visitors and 165 completed orders."
  },
  {
    "id": "cs-58",
    "title": "Case Study 58 · Shopify Store — A$119.7K (30d)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Australia",
      "30-Day Sales"
    ],
    "image": "/images/work/international/item-07.webp",
    "summary": "Shopify Last 30 days summary displaying A$119,740.63 in total sales (-9%) from 42.7K sessions across all channels.",
    "metrics": [
      {
        "value": "A$119,740.63",
        "label": "30-Day Sales"
      },
      {
        "value": "42.7K",
        "label": "Sessions"
      }
    ],
    "problem": "Holding six-figure monthly AUD revenue stability amidst slight period-over-period softness (-9%).",
    "strategy": "Maintained 42.7K monthly sessions across all channels to protect A$119.7K in 30-day store revenue.",
    "creative": "Consistent multi-channel storefront positioning retaining strong revenue per session in the Australian market."
  },
  {
    "id": "cs-59",
    "title": "Case Study 59 · Shopify Store — A$5,798 Sales",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Australia",
      "Sales Growth"
    ],
    "image": "/images/work/international/item-08.png",
    "summary": "Shopify analytics snippet showing A$5,798 in total sales (+15%) and 67 orders (+8%) compared against the prior period trend line.",
    "metrics": [
      {
        "value": "A$5,798",
        "label": "Total Sales"
      },
      {
        "value": "67",
        "label": "Orders"
      }
    ],
    "problem": "Outperforming prior-period revenue and order benchmarks in an Australian Shopify store.",
    "strategy": "Increased order volume by 8% and total AUD sales by 15% over the comparative baseline.",
    "creative": "Targeted merchandising and offer pacing that pushed peak sales cycles well above the prior trend."
  },
  {
    "id": "cs-60",
    "title": "Case Study 60 · Singapore Store — SGD Payouts",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Singapore",
      "SGD Revenue"
    ],
    "image": "/images/work/international/item-09.png",
    "summary": "Settlement column showing eight Singapore Dollar (SGD) entries ranging from $879.78 SGD up to $9,679.17 SGD and $15,100.41 SGD.",
    "metrics": [
      {
        "value": "$15,100.41 SGD",
        "label": "Peak Entry"
      },
      {
        "value": "$9,679.17 SGD",
        "label": "Second Highest"
      }
    ],
    "problem": "Generating consistent multi-thousand-dollar payout cycles in the Singapore e-commerce market.",
    "strategy": "Built recurring SGD order volume producing multiple payouts exceeding $3,000 to $15,100 SGD.",
    "creative": "Localized SGD pricing and checkout presentation tailored to Singaporean online shoppers."
  },
  {
    "id": "cs-61",
    "title": "Case Study 61 · Shopify Live View — $5,623",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "North America",
      "Live View"
    ],
    "image": "/images/work/international/item-10.jpg",
    "summary": "Shopify Live View mobile snapshot displaying 93 visitors right now across North America, $5,623 in total sales, 3,217 sessions (+4.4K%), 13 active carts, 6 checking out, and 4 purchased.",
    "metrics": [
      {
        "value": "$5,623",
        "label": "Total Sales"
      },
      {
        "value": "93",
        "label": "Live Visitors"
      }
    ],
    "problem": "Converting a sudden +4.4K% surge in North American sessions into active cart and checkout completions.",
    "strategy": "Directed high-intent US and North American traffic into the live funnel with 13 active carts and 6 concurrent checkouts.",
    "creative": "Frictionless mobile shopping experience sustaining real-time checkout momentum across 93 live visitors."
  },
  {
    "id": "cs-62",
    "title": "Case Study 62 · UK Shopify Payout — £37,824",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "UK Market",
      "GBP Payout"
    ],
    "image": "/images/work/international/item-11.jpg",
    "summary": "Shopify payout email dated June 7, 2026 confirming £37,824.33 GBP scheduled for bank deposit, derived from £38,071.44 GBP in charges and -£247.11 GBP in refunds.",
    "metrics": [
      {
        "value": "£37,824.33",
        "label": "Net Payout (GBP)"
      },
      {
        "value": "£38,071.44",
        "label": "Gross Charges"
      }
    ],
    "problem": "Scaling UK pound-denominated order volume while keeping refund rates minimal.",
    "strategy": "Generated £38,071.44 GBP in gross charges in a single payout cycle with under 0.7% in refunds (-£247.11 GBP).",
    "creative": "Clear product expectations and localized UK checkout reducing post-purchase refund friction."
  },
  {
    "id": "cs-63",
    "title": "Case Study 63 · EU Shopify Payout — €13,099",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Europe",
      "EUR Payout"
    ],
    "image": "/images/work/international/item-12.png",
    "summary": "Shopify payout notification for June 17, 2026 confirming a €13,099.15 bank deposit with €0.00 in refunds and €0.00 in adjustments.",
    "metrics": [
      {
        "value": "€13,099.15",
        "label": "Total Payout"
      },
      {
        "value": "€0.00",
        "label": "Refunds"
      }
    ],
    "problem": "Capturing European EUR sales volume while maintaining zero refund deductions on payouts.",
    "strategy": "Operated localized European fulfillment and checkout achieving €13,099.15 in net payout with €0.00 refunds.",
    "creative": "Accurate European storefront messaging and EUR checkout building high buyer confidence."
  },
  {
    "id": "cs-64",
    "title": "Case Study 64 · Shopify Balance — $13,643 Transfer",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Balance"
    ],
    "image": "/images/work/international/item-13.png",
    "summary": "Shopify Balance alert notification confirming a $13,643.47 large balance transfer out of the store Shopify Balance account.",
    "metrics": [
      {
        "value": "$13,643.47",
        "label": "Balance Transfer"
      },
      {
        "value": "Shopify Balance",
        "label": "Account"
      }
    ],
    "problem": "Accumulating and transferring substantial store cash reserves safely from Shopify Balance.",
    "strategy": "Built sufficient store liquidity to execute a $13,643.47 lump-sum balance transfer.",
    "creative": "Consistent revenue generation supporting healthy working capital inside Shopify Balance."
  },
  {
    "id": "cs-65",
    "title": "Case Study 65 · Shopify Store — $3,349 Today",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Daily Orders"
    ],
    "image": "/images/work/international/item-14.jpg",
    "summary": "Shopify mobile Today dashboard reporting $3,349 in gross sales (-5%), 66 orders, and a $50.74 average order value (-5%) across 12:00 AM to 8:00 PM pacing.",
    "metrics": [
      {
        "value": "$3,349",
        "label": "Gross Sales"
      },
      {
        "value": "$50.74",
        "label": "Avg Order Value"
      }
    ],
    "problem": "Maintaining steady intraday order flow and $50+ average order value despite slight (-5%) daily variance.",
    "strategy": "Sustained consistent hourly sales waves between $150 and $250/hr to close 66 orders on the day.",
    "creative": "Bundle and cart-value merchandising holding average order value steady at $50.74."
  },
  {
    "id": "cs-66",
    "title": "Case Study 66 · Shopify Store — $3,449 Today",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "AOV & Orders"
    ],
    "image": "/images/work/international/item-15.jpg",
    "summary": "Shopify Today mobile view recording $3,449 in gross sales (+0.7%), 68 orders, and a $50.72 average order value (+0.7%) with hourly peaks reaching $300.",
    "metrics": [
      {
        "value": "$3,449",
        "label": "Gross Sales"
      },
      {
        "value": "68",
        "label": "Orders"
      }
    ],
    "problem": "Reversing minor intraday softness to push daily gross sales and AOV back into positive territory.",
    "strategy": "Lifted hourly revenue peaks near $300/hr around midday to finish +0.7% ahead on both gross sales and AOV.",
    "creative": "Reliable offer positioning driving 68 orders at a consistent $50.72 average order value."
  },
  {
    "id": "cs-67",
    "title": "Case Study 67 · Shopify Store — $7,227 Yesterday",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Launch Spike"
    ],
    "image": "/images/work/international/item-16.jpg",
    "summary": "Yesterday Shopify dashboard showing $7,227.26 in total sales (+17K%), 146 orders (+14.5K%), a 1.62% conversion rate (+484%), and 50+ orders to fulfill.",
    "metrics": [
      {
        "value": "$7,227.26",
        "label": "Yesterday Sales"
      },
      {
        "value": "146",
        "label": "Orders"
      }
    ],
    "problem": "Igniting rapid sales velocity from zero morning volume into a high-converting afternoon and evening ramp.",
    "strategy": "Scaled second-half-of-day traffic past $1K/hr to achieve +17K% sales growth and 146 orders.",
    "creative": "High-converting product page experience lifting conversion rate by 484% to 1.62%."
  },
  {
    "id": "cs-68",
    "title": "Case Study 68 · Shopify Store — $11,341 Today",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "High Traffic"
    ],
    "image": "/images/work/international/item-17.jpg",
    "summary": "Shopify Today dark-mode dashboard displaying $11,341 in total sales from 17,287 sessions at a 1.4% conversion rate with 94 live visitors.",
    "metrics": [
      {
        "value": "$11,341",
        "label": "Total Sales"
      },
      {
        "value": "17,287",
        "label": "Sessions"
      }
    ],
    "problem": "Handling massive single-day traffic above 17K sessions while keeping storefront conversion stable.",
    "strategy": "Scaled daily sessions to 17,287 with sustained $1K+/hr sales plateaus between 10:00 AM and 8:00 PM.",
    "creative": "Mobile-ready storefront architecture converting 94 concurrent live visitors at a 1.4% rate."
  },
  {
    "id": "cs-69",
    "title": "Case Study 69 · Shopify Store — $5,016 Yesterday",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Daily Revenue"
    ],
    "image": "/images/work/international/item-18.jpg",
    "summary": "Yesterday Shopify overview showing $5,016 in total sales (-33% vs prior period) and 4 live visitors, with midday hourly revenue peaking above $500.",
    "metrics": [
      {
        "value": "$5,016",
        "label": "Yesterday Sales"
      },
      {
        "value": "4",
        "label": "Live Visitors"
      }
    ],
    "problem": "Preserving $5K+ daily revenue performance during a -33% pullback from peak prior-day traffic.",
    "strategy": "Captured peak midday buying windows above $500/hr to secure $5,016 in total daily sales.",
    "creative": "Evergreen product positioning maintaining solid midday demand despite lower overall volume."
  },
  {
    "id": "cs-70",
    "title": "Case Study 70 · Shopify Store — $40.1K (30d)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "30-Day Scale"
    ],
    "image": "/images/work/international/item-19.jpg",
    "summary": "Last 30 days Shopify report (Apr 23–May) recording $40,158.51 in total sales (+4.9K%), 789 orders (+6K%), and a 0.54% conversion rate (+226%), peaking over $4K/day near May 3.",
    "metrics": [
      {
        "value": "$40,158.51",
        "label": "30-Day Sales"
      },
      {
        "value": "789",
        "label": "Orders"
      }
    ],
    "problem": "Scaling a newly ramped store from near-zero baseline into $40K+ monthly revenue.",
    "strategy": "Drove consecutive multi-thousand-dollar daily peaks above $4K/day to reach 789 orders and +4.9K% growth.",
    "creative": "Breakout offer messaging increasing conversion rate by 226% across the 30-day launch window."
  },
  {
    "id": "cs-71",
    "title": "Case Study 71 · Shopify Store — 100+ Orders",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Milestone"
    ],
    "image": "/images/work/international/item-20.jpg",
    "summary": "Shopify Today dashboard showing $1,094.2 in sales (+84%), 35 orders to fulfill, 1 high-risk order, 1 chargeback, and a 100-order milestone banner.",
    "metrics": [
      {
        "value": "$1,094.2",
        "label": "Today Sales"
      },
      {
        "value": "100+",
        "label": "Order Milestone"
      }
    ],
    "problem": "Building early store traction past the first 100 orders while monitoring fulfillment and order risk.",
    "strategy": "Grew daily sales by 84% to $1,094.2 while actively flagging 1 high-risk order and managing 35 pending fulfillments.",
    "creative": "Early-stage product validation driving +180% conversion rate momentum past the 100-order mark."
  },
  {
    "id": "cs-72",
    "title": "Case Study 72 · Shopify Store — $18.4K (15d)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "International",
      "Rapid Scale"
    ],
    "image": "/images/work/international/item-21.jpg",
    "summary": "Shopify report for May 29–Jun 12 showing $18,454.09 in total sales (+5.8M%), a surge past $4K/day around June 8, and 50 orders awaiting fulfillment.",
    "metrics": [
      {
        "value": "$18,454.09",
        "label": "Period Sales"
      },
      {
        "value": "50",
        "label": "Orders to Fulfill"
      }
    ],
    "problem": "Re-igniting revenue after a flat early-June lull between Jun 3 and Jun 8.",
    "strategy": "Triggered a sharp June 8 breakout scaling past $4K/day to generate $18,454.09 across the two-week window.",
    "creative": "Refreshed campaign push turning sluggish early-June traffic into a rapid multi-day sales spike."
  },
  {
    "id": "cs-73",
    "title": "Case Study 73 · Shopify Today — $1,078 (+49%)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Daily Sales",
      "E-Commerce"
    ],
    "image": "/images/work/international/item-22.jpg",
    "summary": "Shopify mobile dashboard for Today showing $1,078 in total sales (+49%) across 404 sessions (+9%) with 7 live visitors and +63% order growth, alongside 50+ orders to fulfill.",
    "metrics": [
      {
        "value": "$1,078",
        "label": "Total Sales (+49%)"
      },
      {
        "value": "404",
        "label": "Sessions (+9%)"
      }
    ],
    "problem": "Daily store traffic and order volume needed stronger upward momentum across peak daytime hours between 10:00 AM and 8:00 PM.",
    "strategy": "Scaled acquisition and storefront conversion flow to lift daily revenue +49% and order volume +63% over the prior benchmark.",
    "creative": "Aligned ad-to-storefront messaging with high-intent offers, driving 50+ fulfillable orders in a single day."
  },
  {
    "id": "cs-74",
    "title": "Case Study 74 · Shopify Balance — $2,199.89 Transfer",
    "category": "Shopify",
    "tags": [
      "Shopify Balance",
      "Payout",
      "E-Commerce"
    ],
    "image": "/images/work/international/item-23.jpg",
    "summary": "Shopify Balance alert confirming a $2,199.89 balance transfer out of the store Shopify Balance account.",
    "metrics": [
      {
        "value": "$2,199.89",
        "label": "Balance Transfer"
      },
      {
        "value": "Shopify Balance",
        "label": "Payout Account"
      }
    ],
    "problem": "Needed reliable cash-flow velocity and verified store payouts to reinvest into ongoing ad spend and inventory.",
    "strategy": "Maintained steady Shopify store sales and payout cadence, enabling a $2,199.89 balance transfer.",
    "creative": "Sustained profitable conversion campaigns that translated storefront revenue into withdrawable Shopify Balance funds."
  },
  {
    "id": "cs-75",
    "title": "Case Study 75 · Shopify Today — $1,607 (+88%)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Daily Sales",
      "Traffic Growth"
    ],
    "image": "/images/work/international/item-24.jpg",
    "summary": "Shopify Today snapshot recording $1,607 in total sales (+88%) from 671 sessions (+43%) with +100% order growth, 50+ orders pending fulfillment, and $239.94 in payouts in 2 days.",
    "metrics": [
      {
        "value": "$1,607",
        "label": "Total Sales (+88%)"
      },
      {
        "value": "671",
        "label": "Sessions (+43%)"
      }
    ],
    "problem": "Store needed stronger conversion efficiency so higher intraday traffic translated into doubled order volume.",
    "strategy": "Expanded top-performing traffic campaigns during the 10:00 AM–8:00 PM peak window, driving +43% more sessions and +88% higher sales.",
    "creative": "Deployed high-converting storefront offers that pushed order growth up +100% and queued 50+ orders for fulfillment."
  },
  {
    "id": "cs-76",
    "title": "Case Study 76 · Shopify 90-Day Ramp — $19,262",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "90-Day Growth",
      "Store Launch"
    ],
    "image": "/images/work/international/item-25.jpg",
    "summary": "Shopify 90-day overview (Apr 5–Jun 24+) showing a store scaling from a $0 baseline in April–mid-May to $19,262 in total sales, crossing $1,000/day by late June with 50+ orders to fulfill.",
    "metrics": [
      {
        "value": "$19,262",
        "label": "90-Day Total Sales"
      },
      {
        "value": "50+",
        "label": "Orders to Fulfill"
      }
    ],
    "problem": "A newly launched Shopify store sat at $0 daily sales from Apr 5 through mid-May before paid acquisition kicked in.",
    "strategy": "Launched and progressively scaled campaigns from late May through late June, lifting daily sales past the $1K mark.",
    "creative": "Built full-funnel product creatives and landing experiences that turned an inactive storefront into a $19,262 90-day run."
  },
  {
    "id": "cs-77",
    "title": "Case Study 77 · Shopify Traffic Surge — 2,966 Sessions",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Traffic Spike",
      "Daily Sales"
    ],
    "image": "/images/work/international/item-26.jpg",
    "summary": "Shopify Today dashboard capturing a +253% traffic surge to 2,966 sessions and $459.75 in total sales (+143%) across 11 orders, with 11 live visitors and 44 orders ready to fulfill.",
    "metrics": [
      {
        "value": "2,966",
        "label": "Sessions (+253%)"
      },
      {
        "value": "$459.75",
        "label": "Total Sales (+143%)"
      }
    ],
    "problem": "Storefront needed rapid top-of-funnel session volume to feed retargeting and generate immediate daily sales.",
    "strategy": "Drove a +253% session spike peaking mid-day near 700 sessions, lifting daily sales by +143%.",
    "creative": "Used scroll-stopping ad hooks to pull nearly 3,000 daily visitors into the funnel while queueing 44 orders for fulfillment."
  },
  {
    "id": "cs-78",
    "title": "Case Study 78 · US Live View — $1,555 & 42 Orders",
    "category": "Shopify",
    "tags": [
      "Shopify Live View",
      "US Market",
      "Conversion"
    ],
    "image": "/images/work/international/item-27.png",
    "summary": "Shopify Live View showing $1,555 in sales (+59%), 4,814 sessions (+103%), and 42 orders (+56%), with 16 live visitors and top traffic from Houston (86) and Los Angeles.",
    "metrics": [
      {
        "value": "$1,555",
        "label": "Total Sales (+59%)"
      },
      {
        "value": "42",
        "label": "Orders (+56%)"
      }
    ],
    "problem": "Needed to double high-intent US storefront traffic while preserving checkout completion across major metro markets.",
    "strategy": "Scaled US-targeted campaigns (+103% sessions) with strong intent signals across Houston and Los Angeles shoppers.",
    "creative": "Optimized product pages and cart-to-checkout flow, converting 42 orders with 3 active carts and 2 checkouts in progress."
  },
  {
    "id": "cs-79",
    "title": "Case Study 79 · US Live View — $2,003 & 55 Orders",
    "category": "Shopify",
    "tags": [
      "Shopify Live View",
      "US Market",
      "Scaling"
    ],
    "image": "/images/work/international/item-28.png",
    "summary": "Shopify Live View capturing $2,003 in total sales (+54%) across 5,387 sessions (+68%) and 55 orders (+57%), with 16 live visitors, 5 active carts, and 4 shoppers checking out.",
    "metrics": [
      {
        "value": "$2,003",
        "label": "Total Sales (+54%)"
      },
      {
        "value": "55",
        "label": "Orders (+57%)"
      }
    ],
    "problem": "Maintaining conversion momentum as daily sessions scaled past 5,000 visitors across US regions.",
    "strategy": "Sustained US geo-targeted acquisition (led by Houston at 94 sessions), pushing total sales past $2,000 (+54%).",
    "creative": "Kept checkout friction low with clear offers, holding 5 active carts, 4 live checkouts, and 55 completed orders (+57%)."
  },
  {
    "id": "cs-80",
    "title": "Case Study 80 · Shopify Today — $1,866 (48 Orders)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Conversion Rate",
      "Daily Sales"
    ],
    "image": "/images/work/international/item-29.jpg",
    "summary": "Shopify Today dashboard showing $1,866 in total sales across 48 orders at a 1.5% conversion rate (+46%), with 50+ orders pending fulfillment and $97.79 in next-day payouts.",
    "metrics": [
      {
        "value": "$1,866",
        "label": "Total Sales"
      },
      {
        "value": "1.5%",
        "label": "Conversion Rate (+46%)"
      }
    ],
    "problem": "Conversion efficiency needed improvement to keep daily revenue near $2K even during softer traffic windows.",
    "strategy": "Focused on higher-intent audiences and storefront CRO, boosting the conversion rate by +46% to 1.5%.",
    "creative": "Refined product positioning and checkout flow to convert 48 daily orders totaling $1,866."
  },
  {
    "id": "cs-81",
    "title": "Case Study 81 · North America Live — $3,095 (87 Orders)",
    "category": "Shopify",
    "tags": [
      "Shopify Live View",
      "North America",
      "High Volume"
    ],
    "image": "/images/work/international/item-30.png",
    "summary": "Shopify Live View displaying $3,095 in sales (+66%) from 4,304 sessions (+44%) and 87 orders (+81%), with 42 concurrent visitors active across North America.",
    "metrics": [
      {
        "value": "$3,095",
        "label": "Total Sales (+66%)"
      },
      {
        "value": "87",
        "label": "Orders (+81%)"
      }
    ],
    "problem": "Converting high concurrent North American traffic efficiently without letting cart abandonment erode performance.",
    "strategy": "Scaled North American campaigns by +44% in sessions while driving an +81% jump in completed orders.",
    "creative": "Paired high-intent ad creatives with streamlined product pages, generating 87 orders and $3,095 in live daily sales."
  },
  {
    "id": "cs-82",
    "title": "Case Study 82 · 9-Day Scale — $41,674.23 (1.08K Orders)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Rapid Scale",
      "High Volume"
    ],
    "image": "/images/work/international/item-31.jpg",
    "summary": "Shopify 9-day report (May 11–May 19) recording $41,674.23 in total sales (+6.1K%), 86.78K sessions (+4.1K%), and 1.08K orders (+5.9K%).",
    "metrics": [
      {
        "value": "$41,674.23",
        "label": "9-Day Sales (+6.1K%)"
      },
      {
        "value": "1.08K",
        "label": "Orders (+5.9K%)"
      }
    ],
    "problem": "Needed an aggressive scale-up from baseline traffic to capture peak nine-day demand.",
    "strategy": "Ramped traffic aggressively to 86.78K sessions (+4.1K%), converting 1.08K orders in a nine-day sprint.",
    "creative": "Launched breakout winning creatives that sustained high-volume conversion across more than a thousand orders."
  },
  {
    "id": "cs-83",
    "title": "Case Study 83 · $10K Day — $10,033 (+102%)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "$10K Day",
      "2.3% CVR"
    ],
    "image": "/images/work/international/item-32.jpeg",
    "summary": "Shopify Today dashboard hitting $10,033 in single-day total sales (+102%) with +98% order growth, a 2.3% conversion rate, and 23 live visitors.",
    "metrics": [
      {
        "value": "$10,033",
        "label": "Daily Sales (+102%)"
      },
      {
        "value": "2.3%",
        "label": "Conversion Rate"
      }
    ],
    "problem": "Breaking past the $5K/day ceiling required doubling daily sales while maintaining a strong >2% conversion rate.",
    "strategy": "Scaled winning campaigns through the afternoon peak past $1K/hour, doubling daily revenue (+102%) and orders (+98%).",
    "creative": "High-converting product offers and landing pages held a 2.3% conversion rate through a $10,033 single-day surge."
  },
  {
    "id": "cs-84",
    "title": "Case Study 84 · 26-Day Scale — $101,086 ($107.33 AOV)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "$100K+ Month",
      "High AOV"
    ],
    "image": "/images/work/international/item-33.jpg",
    "summary": "Shopify report for Jul 5–Jul 30 achieving $101,086 in total sales (+126.3K%) with a $107.33 average order value (+263%) and 12 live visitors.",
    "metrics": [
      {
        "value": "$101,086",
        "label": "Total Sales (Jul 5–30)"
      },
      {
        "value": "$107.33",
        "label": "Avg Order Value (+263%)"
      }
    ],
    "problem": "Scaling a store past $100K in under a month required lifting both daily revenue velocity and average order value.",
    "strategy": "Combined aggressive campaign scaling with higher-ticket pricing/bundles to boost AOV by +263% to $107.33 and cross $101K.",
    "creative": "Value-stacked offer creatives drove sustained daily revenue growth above $5K/day by late July."
  },
  {
    "id": "cs-85",
    "title": "Case Study 85 · US & AU Live View — $5,054 (48 Orders)",
    "category": "Shopify",
    "tags": [
      "Shopify Live View",
      "US & Australia",
      "Global Scale"
    ],
    "image": "/images/work/international/item-34.jpg",
    "summary": "Shopify Live View showing $5,054 in sales (+12%), 2,851 sessions (+88%), and 48 orders (+50%), with 63 live visitors led by Atlanta (72) and Sydney (66).",
    "metrics": [
      {
        "value": "$5,054",
        "label": "Total Sales (+12%)"
      },
      {
        "value": "48",
        "label": "Orders (+50%)"
      }
    ],
    "problem": "Expanding international reach across US and Australian markets while keeping order volume growing across time zones.",
    "strategy": "Targeted multi-geo campaigns across the US (Atlanta) and Australia (Sydney, Melbourne), lifting sessions +88% and orders +50%.",
    "creative": "High-ticket storefront positioning generated $5,054 across 48 orders with 6 active carts and 5 live checkouts."
  },
  {
    "id": "cs-86",
    "title": "Case Study 86 · 365-Day Store — $349,380 (3.9% CVR)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "365-Day Revenue",
      "3.9% CVR"
    ],
    "image": "/images/work/international/item-35.jpg",
    "summary": "Shopify 365-day performance view (Sep 2025–Jul 2026+) recording $349,380 in total sales across 6,520 orders at a 3.9% conversion rate.",
    "metrics": [
      {
        "value": "$349,380",
        "label": "365-Day Total Sales"
      },
      {
        "value": "6,520",
        "label": "Orders (3.9% CVR)"
      }
    ],
    "problem": "Scaling a brand toward $350K annual revenue while holding a consistently high conversion rate above 3.5%.",
    "strategy": "Built repeatable multi-month acquisition waves peaking near $60K/period across late 2025 and 2026.",
    "creative": "Maintained strong product-market fit and high-converting storefront funnels, sustaining a 3.9% conversion rate over 6,520 orders."
  },
  {
    "id": "cs-87",
    "title": "Case Study 87 · 365-Day Store — $354,427 (6,579 Orders)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "365-Day Revenue",
      "Consistent CVR"
    ],
    "image": "/images/work/international/item-36.jpg",
    "summary": "Updated 365-day Shopify overview (Sep 2025–Jul 2026+) reaching $354,427 in total sales and 6,579 orders while holding a 3.9% conversion rate and 7 live visitors.",
    "metrics": [
      {
        "value": "$354,427",
        "label": "365-Day Total Sales"
      },
      {
        "value": "6,579",
        "label": "Orders (3.9% CVR)"
      }
    ],
    "problem": "Sustaining conversion efficiency and daily order flow past the $350K annual milestone without fatigue.",
    "strategy": "Continued steady campaign pacing to add incremental revenue (+59 orders to 6,579) while protecting the 3.9% CVR.",
    "creative": "Refreshed proven ad angles and evergreen landing pages to maintain steady checkout performance."
  },
  {
    "id": "cs-88",
    "title": "Case Study 88 · Shopify Today — $1,421.48 (+41%)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Daily Sales",
      "Order Growth"
    ],
    "image": "/images/work/international/item-37.jpg",
    "summary": "Shopify Today report displaying $1,421.48 in total sales (+41%) across 2.89K sessions (+21%) and 34 orders (+36%), with 50+ orders awaiting fulfillment.",
    "metrics": [
      {
        "value": "$1,421.48",
        "label": "Total Sales (+41%)"
      },
      {
        "value": "34",
        "label": "Orders (+36%)"
      }
    ],
    "problem": "Ensuring daily sales and order growth outpaced session growth rather than relying solely on raw click volume.",
    "strategy": "Improved audience quality so a +21% session lift produced +36% more orders and +41% higher total sales.",
    "creative": "Aligned ad messaging with high-converting product pages to drive 34 daily orders and 50+ fulfillable shipments."
  },
  {
    "id": "cs-89",
    "title": "Case Study 89 · Online Store — $9,592.14 (192 Orders)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "US Storefront",
      "Monthly Report"
    ],
    "image": "/images/work/international/item-39.png",
    "summary": "Shopify Online Store analytics for May 24–Jun 25, 2026 showing $9,592.14 in total sales across 13.7K sessions, 192 orders, and a 1.4% conversion rate with live US traffic.",
    "metrics": [
      {
        "value": "$9,592.14",
        "label": "Total Sales (May 24–Jun 25)"
      },
      {
        "value": "192",
        "label": "Orders (13.7K Sessions)"
      }
    ],
    "problem": "Ramping a store from a flat prior period (Apr 21–May 23) into consistent daily revenue throughout June 2026.",
    "strategy": "Launched steady acquisition campaigns across May 24–Jun 25, peaking above $1K/day around Jun 21–22.",
    "creative": "Built product-focused creatives and storefront flow that converted 13.7K sessions into 192 US-led orders."
  },
  {
    "id": "cs-90",
    "title": "Case Study 90 · Live View Breakout — $1,063 (+466%)",
    "category": "Shopify",
    "tags": [
      "Shopify Live View",
      "Breakout Growth",
      "Funnel"
    ],
    "image": "/images/work/international/item-40.png",
    "summary": "Shopify Live View capturing a +466% sales surge to $1,063 alongside 2,453 sessions (+372%), 29 orders (+383%), 58 live visitors, 8 active carts, and 4 active checkouts.",
    "metrics": [
      {
        "value": "$1,063",
        "label": "Total Sales (+466%)"
      },
      {
        "value": "29",
        "label": "Orders (+383%)"
      }
    ],
    "problem": "Storefront needed an immediate burst of qualified traffic to break out of low baseline daily volume.",
    "strategy": "Scaled live traffic by +372% to 2,453 sessions, driving +383% order growth and +466% higher sales.",
    "creative": "High-urgency ad creatives filled the live funnel with 58 concurrent shoppers, 8 active carts, and 4 simultaneous checkouts."
  },
  {
    "id": "cs-91",
    "title": "Case Study 91 · High-CVR Sprint — 7.75% Conversion Rate",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "7.75% CVR",
      "Efficiency"
    ],
    "image": "/images/work/international/item-41.png",
    "summary": "Shopify performance strip showing a 7.75% conversion rate (+191%) that turned 116 sessions (+55%) into 9 orders (+350%) and $230 in total sales (+358%).",
    "metrics": [
      {
        "value": "7.75%",
        "label": "Conversion Rate (+191%)"
      },
      {
        "value": "$230",
        "label": "Total Sales (+358%)"
      }
    ],
    "problem": "Maximizing revenue from lean session volume without overspending on broad top-of-funnel clicks.",
    "strategy": "Focused strictly on high-intent traffic (+55% sessions), producing a +350% jump in orders and +358% lift in sales.",
    "creative": "Sharp offer-to-page alignment drove a standout 7.75% storefront conversion rate."
  },
  {
    "id": "cs-92",
    "title": "Case Study 92 · Paid Campaign Scale — $13,076.77 Spend",
    "category": "Meta Ads",
    "tags": [
      "Paid Ads",
      "5.97M Impressions",
      "503 Conversions"
    ],
    "image": "/images/work/international/item-42.png",
    "summary": "Ad campaign Performance dashboard for Jul 31–Aug 24, 2026 showing 13,076.77 USD in ad spend, 5,965,211 impressions, a 1.02% destination CTR, and 503 tracked conversions.",
    "metrics": [
      {
        "value": "$13,076.77",
        "label": "Ad Spend (Jul 31–Aug 24)"
      },
      {
        "value": "503",
        "label": "Conversions (5.97M Impr.)"
      }
    ],
    "problem": "Needed to scale paid reach rapidly in August without losing click-through efficiency across multi-campaign spend.",
    "strategy": "Ramped daily ad spend up to ~$1.5K/day between Aug 6 and Aug 16, delivering nearly 6M impressions and 503 conversions.",
    "creative": "High-reach ad creatives sustained a 1.02% destination CTR across 5,965,211 impressions."
  },
  {
    "id": "cs-93",
    "title": "Case Study 93 · Live View 164 Orders Surge",
    "category": "Shopify",
    "tags": [
      "Shopify Live View",
      "PKR Store",
      "Checkout Funnel"
    ],
    "image": "/images/work/screenshots/item-01.jpg",
    "summary": "Shopify Live View capturing 1,788 sessions (+42%) and 164 orders (+228%) with total sales up 56% in PKR.",
    "metrics": [
      {
        "value": "164",
        "label": "Orders (+228%)"
      },
      {
        "value": "1,788",
        "label": "Sessions (+42%)"
      }
    ],
    "problem": "Live View shows 21 active visitors with 10 checking out and 1 active cart, requiring smooth checkout completion to capture real-time demand.",
    "strategy": "Scaled traffic volume by 42% while driving order volume up 228% across the live funnel.",
    "creative": "Conversion-focused store flow sustaining high-intent traffic through active cart and checkout stages."
  },
  {
    "id": "cs-94",
    "title": "Case Study 94 · 9.21% Intraday Conversion Spike",
    "category": "Shopify",
    "tags": [
      "Shopify Analytics",
      "9.21% CVR",
      "Daily Revenue"
    ],
    "image": "/images/work/screenshots/item-02.jpg",
    "summary": "Single-day Shopify dashboard showing Rs 27,642 in total sales (+65%), 152 sessions, and a 9.21% conversion rate (+40%) with 50+ orders to fulfill.",
    "metrics": [
      {
        "value": "9.21%",
        "label": "Conversion Rate (+40%)"
      },
      {
        "value": "Rs 27,642",
        "label": "Total Sales (+65%)"
      }
    ],
    "problem": "Daily conversion fluctuated sharply with a 30% intraday peak around 10:00 AM against 152 total sessions.",
    "strategy": "Capitalized on peak-hour traffic windows to push total sales 65% higher alongside a 40% conversion lift.",
    "creative": "High-converting product offer and checkout flow supporting 50+ orders to fulfill and payments to capture."
  },
  {
    "id": "cs-95",
    "title": "Case Study 95 · 7-Day Traffic & Order Growth",
    "category": "Shopify",
    "tags": [
      "Shopify Analytics",
      "Jun 10–17, 2026",
      "PKR 742.2K"
    ],
    "image": "/images/work/screenshots/item-03.jpg",
    "summary": "For Jun 10–17, 2026 versus Jun 2–9, 2026, the store generated 4,720 sessions (+49%), 90 orders (+58%), PKR 742.2K in total sales (-21%), and a 1.84% conversion rate (+4%).",
    "metrics": [
      {
        "value": "PKR 742.2K",
        "label": "Total Sales"
      },
      {
        "value": "90",
        "label": "Orders (+58%)"
      }
    ],
    "problem": "While sessions grew 49% and orders increased 58%, total sales dipped 21% week-over-week compared to Jun 2–9.",
    "strategy": "Expanded top-of-funnel volume to 4,720 sessions while lifting conversion rate 4% to 1.84%.",
    "creative": "Entry-offer positioning that drove 58% more orders despite lower revenue per order."
  },
  {
    "id": "cs-96",
    "title": "Case Study 96 · Rs 82.844M 90-Day Scale",
    "category": "Shopify",
    "tags": [
      "Shopify Analytics",
      "Last 90 Days",
      "36.18K Orders"
    ],
    "image": "/images/work/screenshots/item-04.jpg",
    "summary": "90-day Shopify performance from Nov 18 through Feb 6 recording Rs 82.844M in gross sales (+123%), 36.18K orders (+122%), and a 6.16% conversion rate (-8%).",
    "metrics": [
      {
        "value": "Rs 82.844M",
        "label": "Gross Sales (+123%)"
      },
      {
        "value": "36.18K",
        "label": "Orders (+122%)"
      }
    ],
    "problem": "Scaling order volume by 122% over 90 days introduced an 8% dip in conversion rate while sustaining 50+ orders to fulfill.",
    "strategy": "Drove sustained multi-month revenue growth peaking near Rs 2M per day around Dec 28 while keeping conversion above 6%.",
    "creative": "High-volume storefront funnel maintaining a 6.16% conversion rate across 36.18K orders."
  },
  {
    "id": "cs-97",
    "title": "Case Study 97 · 30-Day +2.2K% Sales Breakout",
    "category": "Shopify",
    "tags": [
      "Shopify 30 Days",
      "6.1% CVR",
      "Rs 903,227"
    ],
    "image": "/images/work/screenshots/item-05.jpg",
    "summary": "30-day dark-mode Shopify report from Jun 7 past Jun 27 showing Rs 903,227 in total sales (+2.2K%), 545 orders (+1.7K%), and a 6.1% conversion rate.",
    "metrics": [
      {
        "value": "Rs 903,227",
        "label": "Total Sales (+2.2K%)"
      },
      {
        "value": "545",
        "label": "Orders (+1.7K%)"
      }
    ],
    "problem": "Prior-period baseline revenue sat near zero along the dotted trendline before the Jun 7–27 ramp.",
    "strategy": "Scaled daily sales above Rs 50K peaks in late June, generating 545 orders in 30 days.",
    "creative": "Strong product-market messaging converting new traffic at 6.1% across the 30-day window."
  },
  {
    "id": "cs-98",
    "title": "Case Study 98 · Rs 3.357M Weekly Store Run",
    "category": "Shopify",
    "tags": [
      "Shopify 7 Days",
      "Apr 17–23",
      "36.87K Sessions"
    ],
    "image": "/images/work/screenshots/item-06.jpg",
    "summary": "Last 7 days view (Apr 17–23) showing 36.87K sessions (+9%), Rs 3.357M in gross sales (+24%), and 1.42K orders (+25%) with 29 live visitors.",
    "metrics": [
      {
        "value": "Rs 3.357M",
        "label": "Gross Sales (+24%)"
      },
      {
        "value": "1.42K",
        "label": "Orders (+25%)"
      }
    ],
    "problem": "Session volume dipped around Apr 19 and Apr 22 before rebounding close to 6K daily sessions.",
    "strategy": "Lifted revenue (+24%) and orders (+25%) faster than session growth (+9%) across the 7-day comparison.",
    "creative": "Offer and landing experience converting high-volume Apr 17–23 traffic into 1.42K orders."
  },
  {
    "id": "cs-99",
    "title": "Case Study 99 · PKR 209.4M Six-Month Volume",
    "category": "Shopify",
    "tags": [
      "Oct 2025–Mar 2026",
      "PKR 209.4M",
      "38,750 Fulfilled"
    ],
    "image": "/images/work/screenshots/item-07.jpg",
    "summary": "Six-month Shopify Analytics report (Oct 1, 2025–Mar 31, 2026) logging PKR 209,426,879.00 in gross sales, an 18.55% returning customer rate, and 38,750 orders fulfilled.",
    "metrics": [
      {
        "value": "PKR 209.4M",
        "label": "Gross Sales"
      },
      {
        "value": "38,750",
        "label": "Orders Fulfilled"
      }
    ],
    "problem": "Sustaining fulfillment and repeat purchase efficiency across nearly 39,000 orders over a six-month cycle.",
    "strategy": "Combined high-scale acquisition with retention loops to reach an 18.55% returning customer rate.",
    "creative": "Storefront and post-purchase experience supporting PKR 209,426,879.00 in gross volume."
  },
  {
    "id": "cs-100",
    "title": "Case Study 100 · PKR 130.3M Six-Month Store",
    "category": "Shopify",
    "tags": [
      "Oct 2025–Mar 2026",
      "PKR 130.3M",
      "35,359 Fulfilled"
    ],
    "image": "/images/work/screenshots/item-08.jpg",
    "summary": "Shopify Analytics for Oct 1, 2025–Mar 31, 2026 reporting PKR 130,357,808.00 in gross sales, a 16.79% returning customer rate, and 35,359 orders fulfilled.",
    "metrics": [
      {
        "value": "PKR 130.3M",
        "label": "Gross Sales"
      },
      {
        "value": "35,359",
        "label": "Orders Fulfilled"
      }
    ],
    "problem": "Converting tens of thousands of one-time buyers into repeat customers across a high-volume six-month window.",
    "strategy": "Maintained consistent fulfillment throughput across 35,359 orders with a 16.79% returning customer rate.",
    "creative": "Retention-supported merchandising driving PKR 130,357,808.00 in gross sales."
  },
  {
    "id": "cs-101",
    "title": "Case Study 101 · Rs 10.042M 14-Day Sprint",
    "category": "Shopify",
    "tags": [
      "Mar 1–14",
      "Rs 10.042M",
      "3.09K Orders"
    ],
    "image": "/images/work/screenshots/item-09.jpg",
    "summary": "Two-week Shopify report (Mar 1–Mar 14) delivering Rs 10.042M in gross sales (+375%), 3.09K orders (+320%), and a 1.89% conversion rate (-19%).",
    "metrics": [
      {
        "value": "Rs 10.042M",
        "label": "Gross Sales (+375%)"
      },
      {
        "value": "3.09K",
        "label": "Orders (+320%)"
      }
    ],
    "problem": "Rapidly scaling gross sales by 375% over 14 days diluted conversion rate by 19% to 1.89%.",
    "strategy": "Pushed daily revenue near the Rs 1M mark around Mar 6–8, growing orders 320% over the prior period.",
    "creative": "Aggressive top-of-funnel expansion capturing 3.09K orders with 21 live visitors on site."
  },
  {
    "id": "cs-102",
    "title": "Case Study 102 · 568% 7-Day Sales Turnaround",
    "category": "Shopify",
    "tags": [
      "Shopify 7 Days",
      "Jun 11–17",
      "Rs 417,207"
    ],
    "image": "/images/work/screenshots/item-10.jpg",
    "summary": "Last 7 days dashboard (Jun 11–17) recording Rs 417,207 in total sales (+568%), 58 orders (+100%), and gross sales up 99% with 19 orders to fulfill.",
    "metrics": [
      {
        "value": "Rs 417,207",
        "label": "Total Sales (+568%)"
      },
      {
        "value": "58",
        "label": "Orders (+100%)"
      }
    ],
    "problem": "Net total sales dipped below zero around Jun 13 and trailed prior refunds/adjustments before stabilizing above Rs 50K–100K.",
    "strategy": "Doubled order count (+100% to 58 orders) and grew total sales 568% week-over-week.",
    "creative": "Recovered mid-week momentum to finish Jun 15–17 consistently in positive net sales territory."
  },
  {
    "id": "cs-103",
    "title": "Case Study 103 · Rs 249K 7-Day Relaunch",
    "category": "Shopify",
    "tags": [
      "Shopify 7 Days",
      "Jun 5–11",
      "5.54% CVR"
    ],
    "image": "/images/work/screenshots/item-11.jpg",
    "summary": "Last 7 days report (Jun 5–11) showing Rs 249,366 in total sales (+11.2K%), 230 orders (+22.9K%), and a 5.54% conversion rate (+133%).",
    "metrics": [
      {
        "value": "Rs 249,366",
        "label": "Total Sales (+11.2K%)"
      },
      {
        "value": "230",
        "label": "Orders (+22.9K%)"
      }
    ],
    "problem": "The previous period sat near zero sales across the baseline before the Jun 5–11 surge.",
    "strategy": "Ramped daily revenue above Rs 40K peaks while improving conversion rate 133% to 5.54%.",
    "creative": "High-converting product page experience turning fresh traffic into 230 orders in 7 days."
  },
  {
    "id": "cs-104",
    "title": "Case Study 104 · BHD 8,574 90-Day Gulf Store",
    "category": "Shopify",
    "tags": [
      "BHD Currency",
      "Last 90 Days",
      "478 Orders"
    ],
    "image": "/images/work/screenshots/item-12.jpg",
    "summary": "Last 90 days Shopify view (Mar 15–Jun 3+) showing BHD 8,574.1 in total sales (+35%), 478 orders (+38%), and a 1.7% conversion rate (+4%).",
    "metrics": [
      {
        "value": "BHD 8,574.1",
        "label": "Total Sales (+35%)"
      },
      {
        "value": "478",
        "label": "Orders (+38%)"
      }
    ],
    "problem": "Daily sales fluctuated between BHD 0 and BHD 300+ over the 90-day stretch with a 1.7% conversion rate.",
    "strategy": "Grew total sales 35%, orders 38%, and conversion rate 4% consistently across a 90-day Gulf-market window.",
    "creative": "Regional BHD-priced storefront maintaining steady multi-month order growth."
  },
  {
    "id": "cs-105",
    "title": "Case Study 105 · PKR 2.2M at 7.78% Conversion",
    "category": "Shopify",
    "tags": [
      "Shopify Summary",
      "7.78% CVR",
      "1,107 Orders"
    ],
    "image": "/images/work/screenshots/item-13.jpg",
    "summary": "Shopify metrics strip reporting 13.8K sessions (+52%), PKR 2.2M in total sales (+48%), 1,107 orders (+40%), and a 7.78% conversion rate (-8%).",
    "metrics": [
      {
        "value": "PKR 2.2M",
        "label": "Total Sales (+48%)"
      },
      {
        "value": "7.78%",
        "label": "Conversion Rate"
      }
    ],
    "problem": "Scaling sessions by 52% to 13.8K introduced an 8% dip in conversion rate while still holding at 7.78%.",
    "strategy": "Converted high-intent traffic into 1,107 orders (+40%) and PKR 2.2M in total sales (+48%).",
    "creative": "Streamlined checkout and offer clarity preserving a 7.78% conversion rate at higher traffic volume."
  },
  {
    "id": "cs-106",
    "title": "Case Study 106 · Rs 17.1M 30-Day Dark View",
    "category": "Shopify",
    "tags": [
      "Shopify 30 Days",
      "Rs 17.1M",
      "8,904 Orders"
    ],
    "image": "/images/work/screenshots/item-14.jpg",
    "summary": "30-day Shopify dark-mode summary (Jun 7 past Jun 27) showing Rs 17.1M in total sales (+29%), 8,904 orders (+21%), a 3.6% conversion rate (+5%), and 29 live visitors.",
    "metrics": [
      {
        "value": "Rs 17.1M",
        "label": "Total Sales (+29%)"
      },
      {
        "value": "8,904",
        "label": "Orders (+21%)"
      }
    ],
    "problem": "High-volume daily revenue swung between roughly Rs 300K and Rs 900K across the 30-day cycle.",
    "strategy": "Lifted all three core levers simultaneously: sales (+29%), orders (+21%), and conversion rate (+5% to 3.6%).",
    "creative": "Consistent full-funnel execution handling nearly 9,000 orders in 30 days."
  },
  {
    "id": "cs-107",
    "title": "Case Study 107 · 52 Live Visitors Early-Day Spike",
    "category": "Shopify",
    "tags": [
      "Shopify Today",
      "52 Live Visitors",
      "Rs 181,380"
    ],
    "image": "/images/work/screenshots/item-15.jpg",
    "summary": "Today view capturing 52 live visitors, Rs 181,380 in gross sales (+41%), 56 orders (+56%), and a 2.34% conversion rate (+41%) with 42 orders to fulfill.",
    "metrics": [
      {
        "value": "Rs 181,380",
        "label": "Gross Sales (+41%)"
      },
      {
        "value": "56",
        "label": "Orders (+56%)"
      }
    ],
    "problem": "Early-morning revenue opened well above Rs 50K after 12:00 AM and needed sustained momentum through the day.",
    "strategy": "Drove a 41% lift in both gross sales and conversion rate alongside 56% more orders than the comparison period.",
    "creative": "Active storefront demand generating 52 concurrent live visitors and 50+ payments to capture."
  },
  {
    "id": "cs-108",
    "title": "Case Study 108 · Rs 1.33M 30-Day +366% Lift",
    "category": "Shopify",
    "tags": [
      "Shopify 30 Days",
      "May 12–Jun 1",
      "5.81% CVR"
    ],
    "image": "/images/work/screenshots/item-16.jpg",
    "summary": "Last 30 days report (May 12–Jun 1+) showing Rs 1.33M in total sales (+366%), 1.14K orders (+388%), and a 5.81% conversion rate (+36%).",
    "metrics": [
      {
        "value": "Rs 1.33M",
        "label": "Total Sales (+366%)"
      },
      {
        "value": "1.14K",
        "label": "Orders (+388%)"
      }
    ],
    "problem": "Total sales spiked near Rs 400K in mid-May before a sharp negative adjustment around May 22 and flat late-May volume.",
    "strategy": "Captured 1.14K orders (+388%) and improved conversion rate 36% to 5.81% over the 30-day window.",
    "creative": "High-converting mid-month campaign peak driving +366% net sales growth over the prior period."
  },
  {
    "id": "cs-109",
    "title": "Case Study 109 · Miras Living 30-Day Rs 1.1M",
    "category": "Shopify",
    "tags": [
      "Miras Living",
      "Shopify 30 Days",
      "6.2% CVR"
    ],
    "image": "/images/work/screenshots/item-17.jpg",
    "summary": "Miras Living 30-day dashboard (Jun 11 past Jul 1) showing Rs 1.1M in total sales (+1.4K%), 638 orders (+963%), and a 6.2% conversion rate.",
    "metrics": [
      {
        "value": "Rs 1.1M",
        "label": "Total Sales (+1.4K%)"
      },
      {
        "value": "638",
        "label": "Orders (+963%)"
      }
    ],
    "problem": "Miras Living started from near-zero comparison sales before scaling into multiple Rs 50K+ daily peaks after Jun 21.",
    "strategy": "Scaled Miras Living to Rs 1.1M (+1.4K%) and 638 orders (+963%) over 30 days.",
    "creative": "Home-living storefront conversion flow sustaining a 6.2% conversion rate through Jun 11–Jul 1."
  },
  {
    "id": "cs-110",
    "title": "Case Study 110 · Rs 921K Day at 12.93% CVR",
    "category": "Shopify",
    "tags": [
      "Shopify Today",
      "12.93% CVR",
      "443 Orders"
    ],
    "image": "/images/work/screenshots/item-18.jpg",
    "summary": "Single-day Shopify dashboard showing Rs 921,539 in gross sales (+56%), 443 orders (+138%), and a 12.93% conversion rate (+45%) with 16 live visitors.",
    "metrics": [
      {
        "value": "Rs 921,539",
        "label": "Gross Sales (+56%)"
      },
      {
        "value": "12.93%",
        "label": "Conversion Rate (+45%)"
      }
    ],
    "problem": "Today curve trailed the prior day midnight spike before overtaking strongly from 10:00 AM through 8:00 PM.",
    "strategy": "Lifted orders by 138% to 443 and conversion rate by 45% to 12.93%, driving Rs 921,539 in gross sales.",
    "creative": "High-urgency offer and checkout experience sustaining double-digit 12.93% conversion."
  },
  {
    "id": "cs-111",
    "title": "Case Study 111 · $124,112.44 USD December Scale",
    "category": "Shopify",
    "tags": [
      "USD Store",
      "Dec 1–31, 2025",
      "14.27% Repeat"
    ],
    "image": "/images/work/screenshots/item-19.jpg",
    "summary": "Shopify Analytics for Dec 1–31, 2025 in USD $ reporting $124,112.44 in gross sales and a 14.27% returning customer rate.",
    "metrics": [
      {
        "value": "$124,112.44",
        "label": "Gross Sales (USD)"
      },
      {
        "value": "14.27%",
        "label": "Returning Customer Rate"
      }
    ],
    "problem": "Maximizing December Q4 USD sales volume while retaining first-time holiday shoppers.",
    "strategy": "Sustained upward late-December momentum to close Dec 1–31, 2025 at $124,112.44 in gross sales.",
    "creative": "Q4 storefront merchandising supporting both new USD acquisition and a 14.27% returning customer rate."
  },
  {
    "id": "cs-112",
    "title": "Case Study 112 · Rs 185,586 7-Day Steady Growth",
    "category": "Shopify",
    "tags": [
      "Shopify 7 Days",
      "Jun 15–21",
      "5.62% CVR"
    ],
    "image": "/images/work/screenshots/item-20.jpg",
    "summary": "Last 7 days report (Jun 15–21) showing Rs 185,586 in total sales (+51%), 120 orders (+33%), and a 5.62% conversion rate (+4%).",
    "metrics": [
      {
        "value": "Rs 185,586",
        "label": "Total Sales (+51%)"
      },
      {
        "value": "120",
        "label": "Orders (+33%)"
      }
    ],
    "problem": "Sales dipped near Rs 10K around Jun 18 before rebounding sharply toward Rs 40K on Jun 19–20.",
    "strategy": "Outperformed the comparison week across every KPI: total sales (+51%), orders (+33%), and conversion rate (+4%).",
    "creative": "Consistent product offer holding a 5.62% conversion rate across 120 weekly orders."
  },
  {
    "id": "cs-113",
    "title": "Case Study 113 · Kumail ABO Sales A/B Test",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "ABO A/B Test",
      "Completed Reg"
    ],
    "image": "/images/work/screenshots/item-21.jpg",
    "summary": "Meta Ads campaign Kumail | Sales | A/B Test | ABO | 29-Oct-2025 generating 18 website completed registrations at $3.45 cost per registration on $62.17 total spend.",
    "metrics": [
      {
        "value": "$3.45",
        "label": "Cost per Completed Reg"
      },
      {
        "value": "18",
        "label": "Completed Registrations"
      }
    ],
    "problem": "Validating cost-efficient website completed registrations under a controlled $62.17 ABO A/B test budget.",
    "strategy": "Structured an ABO A/B test under the Sales objective on 29-Oct-2025, yielding 18 registrations at $3.45 each.",
    "creative": "Direct-response ad creative driving $3.45 cost per website completed registration during testing."
  },
  {
    "id": "cs-114",
    "title": "Case Study 114 · Kumail Instant Leads ABO",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Instant Leads",
      "A/B Test"
    ],
    "image": "/images/work/screenshots/item-22.jpg",
    "summary": "Active Meta Instant Leads A/B Test ABO campaign launched 16-Oct-2025 generating 51 Meta leads at $4.45 cost per Meta lead on $226.88 spent.",
    "metrics": [
      {
        "value": "51",
        "label": "Meta Leads"
      },
      {
        "value": "$4.45",
        "label": "Cost per Meta Lead"
      }
    ],
    "problem": "Needed consistent instant lead volume while testing creative performance inside an ABO budget structure.",
    "strategy": "Ran an active Instant Leads A/B Test ABO campaign from 16-Oct-2025, spending $226.88 to capture 51 leads.",
    "creative": "Dark-themed static informational graphic with a focal icon card designed to drive native Meta lead form submissions."
  },
  {
    "id": "cs-115",
    "title": "Case Study 115 · Kumail Instant Leads UGC Test",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Lead Gen",
      "UGC Creative"
    ],
    "image": "/images/work/screenshots/item-23.jpg",
    "summary": "Active Meta Instant Leads A/B Test ABO campaign from 16-Oct-2025 delivering 7 Meta leads at $2.15 cost per Meta lead on $15.06 spent.",
    "metrics": [
      {
        "value": "7",
        "label": "Meta Leads"
      },
      {
        "value": "$2.15",
        "label": "Cost per Meta Lead"
      }
    ],
    "problem": "Testing lower cost-per-lead ad variations within the 16-Oct-2025 Instant Leads ABO campaign.",
    "strategy": "Allocated $15.06 in an active A/B Test ABO setup to capture 7 Meta leads at $2.15 each.",
    "creative": "Presenter-led UGC-style creative built for native feed engagement and fast instant lead capture."
  },
  {
    "id": "cs-116",
    "title": "Case Study 116 · Kumail Sales ABO A/B Test",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "Website Sales",
      "A/B Test"
    ],
    "image": "/images/work/screenshots/item-24.jpg",
    "summary": "Active Meta Sales A/B Test ABO campaign launched 14-Oct-2025 recording 3 website purchases at $11.79 cost per purchase on $35.37 spent.",
    "metrics": [
      {
        "value": "3",
        "label": "Website Purchases"
      },
      {
        "value": "$11.79",
        "label": "Cost per Purchase"
      }
    ],
    "problem": "Validating direct website purchase efficiency in a low-budget A/B test before scaling.",
    "strategy": "Launched an active Sales ABO campaign on 14-Oct-2025, generating 3 website purchases from $35.37 ad spend.",
    "creative": "Presenter and checklist-style graphic highlighting key pain points to convert direct-response website traffic."
  },
  {
    "id": "cs-117",
    "title": "Case Study 117 · Shopify Baseline (Aug 2026)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Baseline",
      "PKR"
    ],
    "image": "/images/work/screenshots/item-25.jpg",
    "summary": "Shopify all-channels analytics for Aug 1–31, 2026 showing 382 sessions, PKR 1,299 in total sales, 1 order, and a 0.26% conversion rate.",
    "metrics": [
      {
        "value": "PKR 1,299",
        "label": "Total Sales"
      },
      {
        "value": "0.26%",
        "label": "Conversion Rate"
      }
    ],
    "problem": "Early-stage store traction produced only 1 order and a 0.26% conversion rate across 382 monthly sessions.",
    "strategy": "Tracked full-month baseline funnel metrics across all channels during Aug 1–31, 2026 to guide optimization.",
    "creative": "Initial storefront setup capturing baseline traffic and checkout behavior prior to conversion improvements."
  },
  {
    "id": "cs-118",
    "title": "Case Study 118 · Shopify 8% CVR Sprint (Sep 7–9)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "8% CVR",
      "+362% Sales"
    ],
    "image": "/images/work/screenshots/item-26.jpg",
    "summary": "Shopify three-day report for Sep 7–9, 2026 recording PKR 11.9K in total sales (+362%), 10 orders (+400%), and an 8% conversion rate (+456%) from 125 sessions (-10%).",
    "metrics": [
      {
        "value": "8%",
        "label": "Conversion Rate (+456%)"
      },
      {
        "value": "PKR 11.9K",
        "label": "Total Sales (+362%)"
      }
    ],
    "problem": "Sessions declined 10% to 125 during Sep 7–9, requiring higher purchase efficiency from existing traffic.",
    "strategy": "Lifted conversion rate by 456% to 8%, driving 10 orders (+400%) and +362% higher total sales.",
    "creative": "High-converting product and checkout flow turning lower traffic volume into PKR 11.9K in sales."
  },
  {
    "id": "cs-119",
    "title": "Case Study 119 · Shopify Monthly Growth (Aug 2026)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "PKR 71.6K",
      "2.49% CVR"
    ],
    "image": "/images/work/screenshots/item-27.jpg",
    "summary": "Shopify all-channels monthly summary for Aug 1–31, 2026 showing 1,401 sessions, PKR 71.6K in total sales, 39 orders, and a 2.49% conversion rate.",
    "metrics": [
      {
        "value": "PKR 71.6K",
        "label": "Total Sales"
      },
      {
        "value": "39",
        "label": "Orders (2.49% CVR)"
      }
    ],
    "problem": "Building consistent monthly order volume across 1,401 store sessions.",
    "strategy": "Converted 2.49% of all-channel traffic during Aug 1–31, 2026 to fulfill 39 orders totaling PKR 71.6K.",
    "creative": "Consistent storefront merchandising supporting steady 2.49% monthly checkout conversion."
  },
  {
    "id": "cs-120",
    "title": "Case Study 120 · Shopify Single-Day Surge (Sep 3)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Daily Spike",
      "4.21% CVR"
    ],
    "image": "/images/work/screenshots/item-28.jpg",
    "summary": "Shopify single-day dashboard for Sep 3, 2026 showing 166 sessions (+127%), PKR 18K in total sales, 7 orders, and a 4.21% conversion rate.",
    "metrics": [
      {
        "value": "PKR 18K",
        "label": "Total Sales"
      },
      {
        "value": "4.21%",
        "label": "Conversion Rate"
      }
    ],
    "problem": "Capturing higher daily traffic without diluting store conversion performance.",
    "strategy": "Scaled daily sessions by 127% to 166 on Sep 3, 2026, closing 7 orders at a 4.21% conversion rate.",
    "creative": "Focused landing and checkout experience converting surged daily traffic into PKR 18K in sales."
  },
  {
    "id": "cs-121",
    "title": "Case Study 121 · Shopify PKR 1.12M Scale (Aug–Sep)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "PKR 1.12M",
      "183 Orders"
    ],
    "image": "/images/work/screenshots/item-29.jpg",
    "summary": "Shopify analytics for Aug 1–Sep 6, 2026 reporting PKR 1.12M in total sales (+69%), 183 orders (+65%), 6,288 sessions (+70%), and a 2.78% conversion rate (-3%).",
    "metrics": [
      {
        "value": "PKR 1.12M",
        "label": "Total Sales (+69%)"
      },
      {
        "value": "183",
        "label": "Orders (+65%)"
      }
    ],
    "problem": "Scaling traffic by 70% while keeping conversion rate steady around 2.78%.",
    "strategy": "Grew sessions to 6,288 across Aug 1–Sep 6, 2026, driving a 65% increase in orders and 69% growth in total sales.",
    "creative": "Scalable storefront funnel sustaining 183 orders and PKR 1.12M in revenue under expanded traffic."
  },
  {
    "id": "cs-122",
    "title": "Case Study 122 · Shopify 6-Day Surge (Sep 7–12)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "PKR 314.5K",
      "4.59% CVR"
    ],
    "image": "/images/work/screenshots/item-30.jpg",
    "summary": "Shopify performance for Sep 7–12, 2026 delivering PKR 314.5K in total sales (+96%), 55 orders (+112%), 1,087 sessions (+16%), and a 4.59% conversion rate (+66%).",
    "metrics": [
      {
        "value": "PKR 314.5K",
        "label": "Total Sales (+96%)"
      },
      {
        "value": "4.59%",
        "label": "Conversion Rate (+66%)"
      }
    ],
    "problem": "Multiplying revenue and order output when traffic growth is modest (+16%).",
    "strategy": "Increased conversion rate by 66% to 4.59% during Sep 7–12, 2026, more than doubling orders (+112%) to 55.",
    "creative": "Conversion-tuned product page and checkout experience driving +96% higher total sales."
  },
  {
    "id": "cs-123",
    "title": "Case Study 123 · Shopify Q2 2026 PKR 7.15M Scale",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "Q2 2026",
      "5,050 Orders"
    ],
    "image": "/images/work/screenshots/item-31.jpg",
    "summary": "Shopify Q2 2026 overview across all channels showing PKR 7.15M in gross sales (+40%), 5,050 orders (+39%), 125.7K sessions (+20%), and a 0.27% conversion rate (+262%).",
    "metrics": [
      {
        "value": "PKR 7.15M",
        "label": "Gross Sales (+40%)"
      },
      {
        "value": "5,050",
        "label": "Orders (+39%)"
      }
    ],
    "problem": "Improving conversion efficiency across high-volume quarterly traffic of 125.7K sessions.",
    "strategy": "Lifted Q2 2026 conversion rate by 262% alongside 20% session growth, fulfilling 5,050 orders (+39%).",
    "creative": "High-volume ecommerce storefront converting regional Pakistani traffic into PKR 7.15M gross sales."
  },
  {
    "id": "cs-124",
    "title": "Case Study 124 · Shopify Weekly Breakout (Sep 6–12)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "+4.1K% Sales",
      "4.13% CVR"
    ],
    "image": "/images/work/screenshots/item-32.jpg",
    "summary": "Shopify report for Sep 6–12, 2026 recording 846 sessions (+389%), PKR 73.6K in gross sales (+4.1K%), 37 orders (+3.6K%), and a 4.13% conversion rate.",
    "metrics": [
      {
        "value": "PKR 73.6K",
        "label": "Gross Sales (+4.1K%)"
      },
      {
        "value": "37",
        "label": "Orders (+3.6K%)"
      }
    ],
    "problem": "Rapidly ramping store sales and orders from a low baseline.",
    "strategy": "Expanded weekly sessions by 389% to 846 during Sep 6–12, 2026, converting 37 orders at 4.13%.",
    "creative": "High-converting storefront setup translating breakout traffic into +4.1K% gross sales growth."
  },
  {
    "id": "cs-125",
    "title": "Case Study 125 · Meta Sales 23.49x ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "23.49x ROAS",
      "207 Purchases"
    ],
    "image": "/images/work/screenshots/item-33.jpg",
    "summary": "Meta Ads Maximum-range campaign metrics showing 207 website purchases at PKR 141.84 cost per purchase on PKR 29,361.77 spent, achieving 23.49x purchase ROAS across 171,099 reach.",
    "metrics": [
      {
        "value": "23.49x",
        "label": "Purchase ROAS"
      },
      {
        "value": "207",
        "label": "Website Purchases"
      }
    ],
    "problem": "Achieving high-volume website sales in PKR while keeping cost per purchase under PKR 150.",
    "strategy": "Reached 171,099 users across 188,707 impressions on PKR 29,361.77 spend, closing 207 purchases at PKR 141.84 CPA.",
    "creative": "Conversion-focused Meta sales campaign sustaining 23.49x website purchase ROAS."
  },
  {
    "id": "cs-126",
    "title": "Case Study 126 · INT Testing 01 Sales Account",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "93 Score",
      "184 Purchases"
    ],
    "image": "/images/work/screenshots/item-34.jpg",
    "summary": "Meta Ads Manager overview showing Rs 439,634.53 total spend, a 93-point Opportunity Score, and active campaign INT - Testing 01 | 1000 | with 184 website purchases at PKR 158.74 CPA.",
    "metrics": [
      {
        "value": "184",
        "label": "Website Purchases"
      },
      {
        "value": "PKR 158.74",
        "label": "Cost per Purchase"
      }
    ],
    "problem": "Eliminating non-converting spend like the paused All Open | 13-10-2025 campaign (0 purchases on PKR 473.44 spent).",
    "strategy": "Turned off underperforming open targeting early and scaled INT - Testing 01 | 1000 | to 184 purchases with a 93 Opportunity Score.",
    "creative": "Structured campaign testing framework keeping zero pending optimization recommendations."
  },
  {
    "id": "cs-127",
    "title": "Case Study 127 · Meta Testing 01 — 20.95x ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "20.95x ROAS",
      "184 Purchases"
    ],
    "image": "/images/work/screenshots/item-35.jpg",
    "summary": "Meta Ads Maximum-range breakdown reporting 184 website purchases, PKR 158.74 cost per purchase, PKR 29,208.48 spent, 188,302 impressions, 170,834 reach, and 20.95x purchase ROAS.",
    "metrics": [
      {
        "value": "20.95x",
        "label": "Purchase ROAS"
      },
      {
        "value": "184",
        "label": "Website Purchases"
      }
    ],
    "problem": "Holding return on ad spend above 20x while delivering nearly 190K impressions.",
    "strategy": "Converted 170,834 reach across 188,302 impressions with PKR 29,208.48 spend for PKR 158.74 CPA.",
    "creative": "High-intent Meta sales delivery driving 184 website purchases at 20.95x ROAS."
  },
  {
    "id": "cs-128",
    "title": "Case Study 128 · Meta Campaign 59.64x ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "59.64x ROAS",
      "PKR 93.11 CPA"
    ],
    "image": "/images/work/screenshots/item-36.jpg",
    "summary": "Meta Ads breakdown generating 105 website purchases worth PKR 583,061.00 in conversion value from PKR 9,776.92 spent, achieving 59.64x purchase ROAS and PKR 93.11 CPA across 20,045 reach.",
    "metrics": [
      {
        "value": "59.64x",
        "label": "Purchase ROAS"
      },
      {
        "value": "PKR 583,061",
        "label": "Conversion Value"
      }
    ],
    "problem": "Maximizing website purchase revenue from a tightly capped budget under PKR 10,000.",
    "strategy": "Spent PKR 9,776.92 across 21,888 impressions and 20,045 reach to capture 105 purchases at PKR 93.11 each.",
    "creative": "Ultra-efficient website purchase ad delivery generating PKR 583,061.00 in tracked sales value."
  },
  {
    "id": "cs-129",
    "title": "Case Study 129 · Meta Sales 41.75x ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "41.75x ROAS",
      "173 Purchases"
    ],
    "image": "/images/work/screenshots/item-37.jpg",
    "summary": "Meta Ads campaign view showing 173 website purchases at PKR 114.66 cost per website purchase with a 41.75x purchase ROAS.",
    "metrics": [
      {
        "value": "41.75x",
        "label": "Purchase ROAS"
      },
      {
        "value": "173",
        "label": "Website Purchases"
      }
    ],
    "problem": "Scaling past 170 website purchases while keeping acquisition cost near PKR 115.",
    "strategy": "Sustained a PKR 114.66 cost per website purchase across 173 conversions to hit 41.75x ROAS.",
    "creative": "High-efficiency Meta purchase campaign driving consistent direct website orders."
  },
  {
    "id": "cs-130",
    "title": "Case Study 130 · Meta Sales 18.13x ROAS",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "18.13x ROAS",
      "84 Purchases"
    ],
    "image": "/images/work/screenshots/item-38.jpg",
    "summary": "Meta Ads campaign report recording 84 website purchases at PKR 233.51 CPA on PKR 19,615.18 spent, delivering 18.13x purchase ROAS across 30,294 reach and 37,028 impressions.",
    "metrics": [
      {
        "value": "18.13x",
        "label": "Purchase ROAS"
      },
      {
        "value": "84",
        "label": "Website Purchases"
      }
    ],
    "problem": "Converting modest reach profitably with a controlled sub-PKR 20K spend.",
    "strategy": "Deployed PKR 19,615.18 across 37,028 impressions and 30,294 reach to generate 84 website purchases.",
    "creative": "Direct-response website sales delivery maintaining 18.13x ROAS at PKR 233.51 CPA."
  },
  {
    "id": "cs-131",
    "title": "Case Study 131 · Meta Maximum ROAS 23.49x",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "23.49x ROAS",
      "PKR 141.84 CPA"
    ],
    "image": "/images/work/screenshots/item-39.jpg",
    "summary": "Meta Ads Maximum-period summary showing 207 website purchases, PKR 141.84 cost per purchase, PKR 29,361.77 spent, 188,707 impressions, 171,099 reach, and 23.49x purchase ROAS.",
    "metrics": [
      {
        "value": "23.49x",
        "label": "Purchase ROAS"
      },
      {
        "value": "PKR 141.84",
        "label": "Cost per Purchase"
      }
    ],
    "problem": "Holding cost per purchase below PKR 150 across cumulative maximum-window delivery.",
    "strategy": "Generated 207 purchases from PKR 29,361.77 spent while reaching 171,099 users.",
    "creative": "Sustained website conversion delivery maintaining 23.49x ROAS over the full campaign lifespan."
  },
  {
    "id": "cs-132",
    "title": "Case Study 132 · Meta 7-Day Scale (430 Orders)",
    "category": "Meta Ads",
    "tags": [
      "Meta Ads",
      "430 Purchases",
      "7.98x ROAS"
    ],
    "image": "/images/work/screenshots/item-40.jpg",
    "summary": "Meta Ads Last 7 days report delivering 430 website purchases on PKR 400.51K spent at PKR 931.42 CPA, achieving 7.98x purchase ROAS across 786,249 impressions and 165,465 reach.",
    "metrics": [
      {
        "value": "430",
        "label": "Website Purchases"
      },
      {
        "value": "7.98x",
        "label": "Purchase ROAS"
      }
    ],
    "problem": "Scaling weekly ad spend past PKR 400K while maintaining strong multi-x ROAS.",
    "strategy": "Invested PKR 400.51K in 7 days across 786,249 impressions and 165,465 reach to drive 430 website purchases.",
    "creative": "High-volume sales delivery sustaining 430 weekly conversions at 7.98x purchase ROAS."
  },
  {
    "id": "cs-133",
    "title": "Case Study 133 · Shopify Hourly Sales Spike (6.2% CVR)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "PKR 151,379",
      "6.2% CVR"
    ],
    "image": "/images/work/screenshots/item-41.png",
    "summary": "Shopify dark-mode dashboard showing PKR 151,379 in gross sales (+194%), 28 orders (+180%), and a 6.2% conversion rate, with hourly spikes surpassing PKR 20K between 10:00 and 20:00.",
    "metrics": [
      {
        "value": "PKR 151,379",
        "label": "Gross Sales (+194%)"
      },
      {
        "value": "6.2%",
        "label": "Conversion Rate"
      }
    ],
    "problem": "Converting daytime shopper surges between 10:00 and 20:00 well above prior baseline performance.",
    "strategy": "Drove 28 orders (+180%) at a 6.2% conversion rate, lifting gross sales 194% to PKR 151,379.",
    "creative": "Peak-hour store conversion flow producing multiple PKR 20K+ hourly revenue spikes."
  },
  {
    "id": "cs-134",
    "title": "Case Study 134 · Shopify PKR 10.88M Scale (Feb 1–25)",
    "category": "Shopify",
    "tags": [
      "Shopify",
      "PKR 10.88M",
      "1.74K Orders"
    ],
    "image": "/images/work/screenshots/item-42.jpeg",
    "summary": "Shopify mobile app report for Feb 1–25 showing 204.81K sessions (+330%), PKR 10.88M in gross sales (+421%), 1.74K orders (+495%), 27 live visitors, and 50+ orders to fulfill.",
    "metrics": [
      {
        "value": "PKR 10.88M",
        "label": "Gross Sales (+421%)"
      },
      {
        "value": "1.74K",
        "label": "Orders (+495%)"
      }
    ],
    "problem": "Rapidly scaling store traffic and order volume across February without checkout bottlenecks.",
    "strategy": "Grew sessions 330% to 204.81K from Feb 1–25, accelerating orders by 495% to 1.74K and gross sales by 421% to PKR 10.88M.",
    "creative": "High-throughput Shopify storefront peaking past 15K daily sessions after Feb 21 with 50+ orders queued."
  }
];
