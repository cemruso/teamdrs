export interface App {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  iconPath: string;
  valueProps: string[];
  gallery: string[];
  comingSoon?: boolean;
  metrics?: {
    label: string;
    value: string;
  }[];
}

export const apps: App[] = [
  {
    slug: "glow",
    name: "Glow",
    shortDescription: "AI-Powered Generative Media App",
    fullDescription:
      "Glow is an AI-powered generative media app at the intersection of fun and high utility. Users create, edit, and share multimedia content with trend-aligned AI packs and personalization features.",
    iconPath: "/images/glow-logo.jpeg",
    valueProps: [
      "Built For Trend Velocity — Rapidly ships trend-aligned content",
      "Taste-Led AI Creation — Editor-curated AI packs for quality",
      "Personalization Beyond Generation — Post-generation AI editing",
      "LTV-Optimized Monetization — Subscriptions + credits model",
      "AI-Powered Short Video Creation — Dynamic, social-ready videos",
    ],
    gallery: [],
    metrics: [
      { label: "Save/Share Rate", value: "71%" },
      { label: "External Share Rate", value: "33%" },
      { label: "Female Users", value: "70%" },
    ],
  },
];
