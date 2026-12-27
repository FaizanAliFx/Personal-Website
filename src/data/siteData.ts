import type { CaseStudy } from "./caseStudies";

export const PROFILE = {
  name: "Faizan Ali",
  role: "Performance Marketer & Creative Strategist",
  experienceYears: 8,
  certCount: 26,
  education: "Marketing Degree — South Asia University, Lahore",
  location: "Lahore, Pakistan",
  whatsapp: "https://wa.me/923126109121",
  phone: "03126109121",
  email: "FaizanAlipaidAds@Gmail.com",
  linkedin: "https://www.linkedin.com/in/faizanalifx/",
  instagram: "https://www.instagram.com/faizanalifx",
  adminEmail: "FaizanAlipaidAds@Gmail.com",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/certificates", label: "Certificates" },
  { href: "/about", label: "About us" },
];

export const MARQUEE_ITEMS = [
  "Meta Ads",
  "TikTok Ads",
  "Google Ads",
  "Snapchat Ads",
  "Creative Strategy",
  "Unit Economics",
  "Funnel Mapping",
  "ROAS & CAC Modeling",
  "Hooks & Ad Angles",
];

export interface PortfolioBrand {
  id: string;
  name: string;
  description: string;
  image: string;
  stats: { value: string; label: string }[];
}

export const PORTFOLIO_BRANDS: PortfolioBrand[] = [
  {
    "id": "hastamuerte",
    "name": "Hastamuerte",
    "description": "Urban streetwear fashion store",
    "image": "/images/portfolio/hastamuerte.webp",
    "stats": [
      {
        "value": "65%",
        "label": "Increase In Revenue"
      },
      {
        "value": "72%",
        "label": "Increase In Ad Revenue"
      },
      {
        "value": "60%",
        "label": "Increase In Unit Sales"
      },
      {
        "value": "57%",
        "label": "Increase In Orders"
      }
    ]
  },
  {
    "id": "sweetapolita",
    "name": "Sweetapolita",
    "description": "Self Expression & Special Items",
    "image": "/images/portfolio/sweetapolita.webp",
    "stats": [
      {
        "value": "69%",
        "label": "Increase In Revenue"
      },
      {
        "value": "69%",
        "label": "Increase In Ad Revenue"
      },
      {
        "value": "69%",
        "label": "Increase In Unit Sales"
      },
      {
        "value": "36%",
        "label": "Increase In Orders"
      }
    ]
  },
  {
    "id": "british-supplements",
    "name": "British Supplements",
    "description": "Premium UK manufactured health supplements",
    "image": "/images/portfolio/british-supplements.webp",
    "stats": [
      {
        "value": "7.8M",
        "label": "Total Sales Generated"
      },
      {
        "value": "8.5%",
        "label": "Return On Investment"
      },
      {
        "value": "75%",
        "label": "Revenue Contribution"
      }
    ]
  },
  {
    "id": "rippl",
    "name": "Rippl",
    "description": "Protective motorcycle riding gear and accessories",
    "image": "/images/portfolio/rippl.webp",
    "stats": [
      {
        "value": "72%",
        "label": "Conversion Rate"
      },
      {
        "value": "47%",
        "label": "AOV Increase"
      },
      {
        "value": "246M",
        "label": "Total Sales"
      },
      {
        "value": "24K+",
        "label": "Products Sold"
      }
    ]
  },
  {
    "id": "kidodido",
    "name": "Kidodido",
    "description": "Montessori wooden toys and climbing furniture",
    "image": "/images/portfolio/kidodido.webp",
    "stats": [
      {
        "value": "42K",
        "label": "Reach"
      },
      {
        "value": "161K",
        "label": "Impressions"
      },
      {
        "value": "367",
        "label": "Leads Generated"
      },
      {
        "value": "$11.82",
        "label": "Cost Per Lead"
      }
    ]
  },
  {
    "id": "notinregs",
    "name": "Notinregs",
    "description": "Military-themed apparel and novelty merchandise",
    "image": "/images/portfolio/notinregs.webp",
    "stats": [
      {
        "value": "85%",
        "label": "Increase In Revenue"
      },
      {
        "value": "70%",
        "label": "Increase In Ad Revenue"
      },
      {
        "value": "85%",
        "label": "Increase In Unit Sales"
      },
      {
        "value": "80%",
        "label": "Increase In Orders"
      }
    ]
  },
  {
    "id": "atp",
    "name": "American Trigger Pullers",
    "description": "Veteran-owned military apparel and gear",
    "image": "/images/portfolio/atp.webp",
    "stats": [
      {
        "value": "55%",
        "label": "Revenue Growth"
      },
      {
        "value": "4.2x",
        "label": "ROAS"
      },
      {
        "value": "30%",
        "label": "New Customer Rate"
      }
    ]
  },
  {
    "id": "tango-foxtrot",
    "name": "Tango Foxtrot",
    "description": "Military-inspired apparel and patriotic merchandise",
    "image": "/images/portfolio/tango-foxtrot.webp",
    "stats": [
      {
        "value": "92%",
        "label": "Online Sales Growth"
      },
      {
        "value": "6.5x",
        "label": "Ad Spend Return"
      },
      {
        "value": "45%",
        "label": "Repeat Purchase"
      }
    ]
  },
  {
    "id": "kona-earth-coffee",
    "name": "Kona Earth Coffee",
    "description": "Premium 100% Kona coffee and Hawaiian gourmet products",
    "image": "/images/portfolio/kona-earth-coffee.webp",
    "stats": [
      {
        "value": "120%",
        "label": "Traffic Increase"
      },
      {
        "value": "5.8x",
        "label": "ROAS"
      },
      {
        "value": "65%",
        "label": "Conversion Boost"
      }
    ]
  },
  {
    "id": "griqos",
    "name": "Griqos",
    "description": "Premium wellness and pain relief products",
    "image": "/images/portfolio/griqos.webp",
    "stats": [
      {
        "value": "48%",
        "label": "Order Volume"
      },
      {
        "value": "3.9x",
        "label": "ROAS"
      },
      {
        "value": "25%",
        "label": "CPA Reduction"
      }
    ]
  },
  {
    "id": "panty-promise",
    "name": "Panty Promise",
    "description": "Organic cotton underwear and seamless panties",
    "image": "/images/portfolio/panty-promise.webp",
    "stats": [
      {
        "value": "75%",
        "label": "Revenue Lift"
      },
      {
        "value": "7.2x",
        "label": "ROAS"
      },
      {
        "value": "50%",
        "label": "Brand Search"
      }
    ]
  },
  {
    "id": "the-moss-way",
    "name": "The Moss Way",
    "description": "Organic Irish Sea Moss and natural wellness products",
    "image": "/images/portfolio/the-moss-way.webp",
    "stats": [
      {
        "value": "62%",
        "label": "Sales Increase"
      },
      {
        "value": "5.5x",
        "label": "ROAS"
      },
      {
        "value": "40%",
        "label": "Engagement Rate"
      }
    ]
  },
  {
    "id": "nurse-yard",
    "name": "Nurse Yard",
    "description": "Compression socks for nurses and healthcare workers",
    "image": "/images/portfolio/nurse-yard.webp",
    "stats": [
      {
        "value": "88%",
        "label": "Digital Growth"
      },
      {
        "value": "6.1x",
        "label": "ROAS"
      },
      {
        "value": "35%",
        "label": "Customer LTV"
      }
    ]
  },
  {
    "id": "lash-by-maya",
    "name": "Lash by Maya",
    "description": "Natural lash and brow growth serums",
    "image": "/images/portfolio/lash-by-maya.webp",
    "stats": [
      {
        "value": "52%",
        "label": "Revenue Boost"
      },
      {
        "value": "4.5x",
        "label": "ROAS"
      },
      {
        "value": "28%",
        "label": "AOV Growth"
      }
    ]
  },
  {
    "id": "one-tap-wireless",
    "name": "One Tap Wireless",
    "description": "3-in-1 wireless charging stations for Apple and Samsung devices",
    "image": "/images/portfolio/one-tap-wireless.webp",
    "stats": [
      {
        "value": "70%",
        "label": "Online Expansion"
      },
      {
        "value": "5.2x",
        "label": "ROAS"
      },
      {
        "value": "42%",
        "label": "Social Traffic"
      }
    ]
  }
];

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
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
  }
];

export interface Review {
  id: string;
  type: "video" | "text";
  name: string;
  role: string;
  quote: string;
  highlight: string;
  videoDuration?: string;
  videoUrl?: string;
}

export const REVIEWS: Review[] = [
  {
    "id": "rev-video-1",
    "type": "video",
    "name": "Client Success Story",
    "role": "Verified Video Testimonial",
    "quote": "Watch real client feedback on scaling e-commerce campaigns, creative strategy, and measurable ROI.",
    "highlight": "Featured Video",
    "videoDuration": "Client Video",
    "videoUrl": "https://intraxmedia.com/images/intrax%20media%20client%20video.mp4"
  },
  {
    "id": "rev-video-slot",
    "type": "video",
    "name": "[Add Custom Video Review]",
    "role": "Custom Video Slot",
    "quote": "Editable slot — add your next client video testimonial URL here to showcase more video reviews.",
    "highlight": "Custom Video Slot",
    "videoDuration": "Add Video"
  },
  {
    "id": "rev-text-1",
    "type": "text",
    "name": "Ali Raza",
    "role": "Founder, Lahore",
    "quote": "Faizan Ali has completely transformed our Shopify store performance. From precise targeting to creative ad campaigns, every step is backed by data. Our revenue has consistently grown month-over-month thanks to his strategic guidance.",
    "highlight": "Data-Backed Growth"
  },
  {
    "id": "rev-text-2",
    "type": "text",
    "name": "Jeff Smith",
    "role": "CEO, New York",
    "quote": "Working with Faizan was a turning point for our brand. He did not just manage campaigns — he understood our audience and fine-tuned every channel for maximum ROI. The results speak for themselves.",
    "highlight": "Maximum ROI"
  },
  {
    "id": "rev-text-3",
    "type": "text",
    "name": "Sara Khan",
    "role": "Marketing Head, Karachi",
    "quote": "His approach combines analytics, creativity, and execution seamlessly. Faizan dives deep into our business needs, providing solutions that are practical yet innovative. We saw significant improvement in both traffic and conversions.",
    "highlight": "Traffic & Conversions"
  },
  {
    "id": "rev-text-4",
    "type": "text",
    "name": "Emma Johnson",
    "role": "Director, London",
    "quote": "From the first consultation, we knew working with Faizan was different. His meticulous planning and hands-on management of our campaigns have consistently exceeded expectations. The ROI on our ad spend has never been higher.",
    "highlight": "Exceeded Expectations"
  },
  {
    "id": "rev-text-5",
    "type": "text",
    "name": "Michael Brown",
    "role": "CMO, Los Angeles",
    "quote": "Faizan’s expertise in paid and organic growth strategies has been remarkable. He continuously optimizes campaigns, adapts to market changes, and delivers measurable results that fuel our business expansion.",
    "highlight": "Measurable Expansion"
  },
  {
    "id": "rev-text-6",
    "type": "text",
    "name": "Olivia Davis",
    "role": "CEO, Manchester",
    "quote": "Working with Faizan Ali has been a strategic advantage. He integrates seamlessly, understands our brand voice, and executes campaigns that generate real impact on revenue and engagement.",
    "highlight": "Revenue Impact"
  },
  {
    "id": "rev-text-custom-1",
    "type": "text",
    "name": "[Custom Review Slot 01]",
    "role": "Add Client Title & City",
    "quote": "Editable slot — paste a real client quote from WhatsApp, Upwork, or LinkedIn here.",
    "highlight": "Custom Review Slot"
  }
];

export const PROCESS_STEPS: { step: string; title: string; desc: string }[] = [
  {
    "step": "STEP 01",
    "title": "Flexible Integration",
    "desc": "I adapt seamlessly to your brand’s current stage, ad accounts, and creative workflow while maintaining strict profit benchmarks."
  },
  {
    "step": "STEP 02",
    "title": "Advanced Protection",
    "desc": "Resilient Pixel / CAPI tracking and clean attribution setup so signal loss never slows down your campaign scaling."
  },
  {
    "step": "STEP 03",
    "title": "Audience Enhancement",
    "desc": "Data-backed creative angles and funnel mapping that turn first-click prospects into high-LTV repeat buyers."
  },
  {
    "step": "STEP 04",
    "title": "Full Transparency",
    "desc": "Zero black-box reporting. Direct 1-on-1 clarity into ad spend, contribution profit, creative diagnostics, and net ROI."
  }
];

export const WARRANTIES: { title: string; subtitle: string }[] = [
  {
    "title": "100% Transparency",
    "subtitle": "Full Ad Account & Data Ownership"
  },
  {
    "title": "Profit-First Math",
    "subtitle": "Grounded In Margin, CAC & LTV"
  },
  {
    "title": "1-On-1 Direct Access",
    "subtitle": "Personal WhatsApp & Weekly Calls"
  },
  {
    "title": "No Vanity Metrics",
    "subtitle": "Every Decision Tied To Revenue"
  }
];

export interface Certificate {
  title: string;
  issuer: string;
  badge: string;
  category: string;
  image: string;
  description: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    "title": "Meta Official Certificate",
    "issuer": "Meta",
    "badge": "META",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-17.webp",
    "description": "Official Meta Blueprint / Meta Ads platform credential."
  },
  {
    "title": "TikTok Official Certificate",
    "issuer": "TikTok",
    "badge": "TT",
    "category": "TikTok & Social",
    "image": "/images/certificates/cert-21.webp",
    "description": "Official TikTok advertising & performance marketing certification."
  },
  {
    "title": "Gemini Certified Educator",
    "issuer": "Google",
    "badge": "AI",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-14.webp",
    "description": "Official Google Gemini AI certification."
  },
  {
    "title": "Google Ads Mastery Course",
    "issuer": "Ovais Ahmad",
    "badge": "GADS",
    "category": "Google & Analytics",
    "image": "/images/certificates/cert-15.webp",
    "description": "Search, Shopping, Display, and conversion optimization mastery."
  },
  {
    "title": "Marketing Analytics Pro",
    "issuer": "Corey Wisdify",
    "badge": "DATA",
    "category": "Google & Analytics",
    "image": "/images/certificates/cert-16.webp",
    "description": "Data analytics, attribution, and performance measurement."
  },
  {
    "title": "Facebook Ads — Launch Your Best Campaign (2024)",
    "issuer": "Anton Voroniuk · Udemy",
    "badge": "FB",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-08.webp",
    "description": "Modern Meta Ads campaign structure, creative testing, and scaling."
  },
  {
    "title": "Facebook Ads Mastery",
    "issuer": "CourseEnvy · Udemy",
    "badge": "FB",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-09.webp",
    "description": "Ad Manager mastery, pixel tracking, and retargeting funnels."
  },
  {
    "title": "Facebook Ads Certification",
    "issuer": "Dekker Fraser, MBA & Neelish Singhal",
    "badge": "FB",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-10.webp",
    "description": "Strategic audience targeting and paid social profitability."
  },
  {
    "title": "Facebook Ads Marketing",
    "issuer": "Diego Davila · Udemy",
    "badge": "FB",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-11.webp",
    "description": "High-converting ad copy, offer positioning, and campaign scaling."
  },
  {
    "title": "Facebook Ads — ClickSlice",
    "issuer": "Joshua George · Udemy",
    "badge": "FB",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-12.webp",
    "description": "E-commerce Facebook Ads conversion frameworks and ROAS scaling."
  },
  {
    "title": "Facebook Ads Ecommerce Scaling",
    "issuer": "Nik Swami · Udemy",
    "badge": "FB",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-13.webp",
    "description": "Shopify & DTC Facebook Ads testing and budget scaling."
  },
  {
    "title": "Easy Facebook Ads with AI & ChatGPT",
    "issuer": "Jun Wu · Udemy",
    "badge": "AI",
    "category": "Meta & Facebook",
    "image": "/images/certificates/cert-07.webp",
    "description": "AI-assisted ad angles, copywriting, and Meta traffic campaigns."
  },
  {
    "title": "AI Fluency Framework & Foundations",
    "issuer": "AI Certification",
    "badge": "AI",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-01.webp",
    "description": "Foundations of AI workflows and applied strategic fluency."
  },
  {
    "title": "AI For All",
    "issuer": "AI Certification",
    "badge": "AI",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-02.webp",
    "description": "Applied AI systems and practical productivity workflows."
  },
  {
    "title": "Digital & Performance Marketing Fundamentals",
    "issuer": "Ovais Ahmad",
    "badge": "PM",
    "category": "Google & Analytics",
    "image": "/images/certificates/cert-04.webp",
    "description": "Core digital acquisition, funnel tracking, and paid media fundamentals."
  },
  {
    "title": "Digital Marketing Fundamentals",
    "issuer": "Daragh Walsh · Udemy",
    "badge": "DM",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-05.webp",
    "description": "Full-funnel digital marketing strategy and channel alignment."
  },
  {
    "title": "Digital Marketing Mastery",
    "issuer": "Adam Erhart",
    "badge": "DM",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-06.webp",
    "description": "Customer acquisition, positioning, and repeatable marketing systems."
  },
  {
    "title": "Business Fundamentals & Marketing Strategy",
    "issuer": "365 Careers",
    "badge": "BIZ",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-03.webp",
    "description": "Unit economics, pricing, positioning, and marketing strategy."
  },
  {
    "title": "Powerful Social Media Marketing",
    "issuer": "Maggie Stara",
    "badge": "SM",
    "category": "TikTok & Social",
    "image": "/images/certificates/cert-18.webp",
    "description": "Beginner-to-advanced social media growth and campaign execution."
  },
  {
    "title": "Understanding Strategic Marketing",
    "issuer": "Chris Croft",
    "badge": "STR",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-22.webp",
    "description": "Strategic market positioning, customer value, and brand growth."
  },
  {
    "title": "Sheikh Sajawal Marketing Certification",
    "issuer": "Sheikh Sajawal",
    "badge": "MKT",
    "category": "TikTok & Social",
    "image": "/images/certificates/cert-19.webp",
    "description": "Practical performance marketing and e-commerce campaign execution."
  },
  {
    "title": "Thrive Certification",
    "issuer": "Thrive",
    "badge": "THR",
    "category": "AI & Strategy",
    "image": "/images/certificates/cert-20.webp",
    "description": "Growth systems and professional marketing certification."
  }
];

export const CERTIFICATE_CATEGORIES = [
  "All",
  "Meta & Facebook",
  "Google & Analytics",
  "TikTok & Social",
  "AI & Strategy",
];

export interface PackageTier {
  name: string;
  monthly: string;
  quarterly: string;
  popular: boolean;
  tagline: string;
  features: string[];
}

export const PACKAGES: PackageTier[] = [
  {
    "name": "Starter",
    "monthly": "[$ —]",
    "quarterly": "[$ —]",
    "popular": false,
    "tagline": "Direct 1-on-1 audit, setup & focused creative testing on one platform.",
    "features": [
      "1 core ad platform (Meta, TikTok, Google, or Snap)",
      "Pixel / CAPI & GA4 tracking audit",
      "4 creative concepts + hooks per month",
      "Bi-weekly profit & ROAS reporting"
    ]
  },
  {
    "name": "Growth",
    "monthly": "[$ —]",
    "quarterly": "[$ —]",
    "popular": true,
    "tagline": "Full-funnel multi-platform scaling & creative strategy led directly by me.",
    "features": [
      "2 ad platforms (e.g., Meta + TikTok or Google)",
      "Full-funnel prospecting & retargeting setup",
      "10 creative briefs, angles & hooks / month",
      "Weekly 1-on-1 strategy call & executive report",
      "Unit-economics & contribution profit model"
    ]
  },
  {
    "name": "Scale",
    "monthly": "[$ —]",
    "quarterly": "[$ —]",
    "popular": false,
    "tagline": "Complete 4-platform media buying & creative direction for scaling brands.",
    "features": [
      "All 4 platforms (Meta, TikTok, Google, Snap)",
      "Direct 1-on-1 strategic partnership with me",
      "Unlimited creative testing briefs & iterations",
      "Contribution-profit, CAC & LTV forecasting",
      "Priority direct WhatsApp support"
    ]
  }
];

export const FAQS: { q: string; a: string }[] = [
  {
    "q": "Which ad platforms do you manage?",
    "a": "I have 8 years of hands-on experience managing paid advertising across Meta Ads, TikTok Ads, Google Ads, and Snapchat Ads."
  },
  {
    "q": "Do I work directly with you?",
    "a": "Yes. Everything here is 1-on-1 with me — strategy, creative direction, campaign audits, and profit reporting."
  },
  {
    "q": "Do you also handle creative strategy and briefs?",
    "a": "Yes. I build ad concepts, scroll-stopping hooks, angles, and creative briefs grounded in live performance data."
  },
  {
    "q": "How do I get started or request custom charges?",
    "a": "Choose a tier on the Charges page, book a 30-minute meeting slot above, or message me directly on WhatsApp (03126109121)."
  }
];
