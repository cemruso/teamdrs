import { ShoppingBag, BarChart3, Eye, Megaphone, Phone } from "lucide-react";
import React from "react";

export interface Agent {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  icon: React.ElementType;
  valueProps: string[];
  gallery: string[]; // Placeholder for now
  comingSoon?: boolean;
}

export const agents: Agent[] = [
  {
    slug: "echo",
    name: "Echo",
    shortDescription: "E-commerce Personal Assistant",
    fullDescription:
      "Hyper-personalize every shopper's journey. Echo isn't just a chatbot; it's a proactive concierge that enriches CRM data and recommends products with uncanny accuracy, driving conversion without lifting a finger.",
    icon: ShoppingBag,
    valueProps: [
      "Real-time shopper intent analysis",
      "Automated CRM enrichment",
      "Zero-touch product recommendations",
      "Seamless integration with major e-commerce platforms",
    ],
    gallery: [],
  },
  {
    slug: "cash",
    name: "Cash",
    shortDescription: "Sales Intelligence Platform",
    fullDescription:
      "Stop guessing why deals close. Cash analyzes every interaction to surface deal-making insights and predict outcomes, turning your sales team into a precision revenue engine.",
    icon: BarChart3,
    valueProps: [
      "Deal prediction and forecasting",
      "Agent performance tracking",
      "Conversation intelligence",
      "Outcome-driven coaching insights",
    ],
    gallery: [],
  },
  {
    slug: "rean",
    name: "Rean",
    shortDescription: "Social Intelligence Platform",
    fullDescription:
      "See what the world sees. Rean processes social media visual content with advanced computer vision to unlock deep demographic and behavioral insights that text analysis misses.",
    icon: Eye,
    valueProps: [
      "Advanced computer vision analysis",
      "Deep demographic profiling",
      "Visual trend detection",
      "Cross-platform social monitoring",
    ],
    gallery: [],
  },
  {
    slug: "frontrow",
    name: "Frontrow",
    shortDescription: "AI Native Outreach Agent",
    fullDescription:
      "Fill your pipeline on autopilot. Frontrow generates high-intent leads and initiates outreach, scaling your top-of-funnel operations without adding headcount.",
    icon: Megaphone,
    valueProps: [
      "Autonomous lead generation",
      "High-intent prospect identification",
      "Personalized outreach sequences",
      "Scalable top-of-funnel automation",
    ],
    gallery: [],
  },
  {
    slug: "donna",
    name: "Donna",
    shortDescription: "AI Receptionist & SDR",
    fullDescription:
      "The receptionist that never sleeps. Donna smartly routes calls and converts leads instantly, ensuring no opportunity slips through the cracks.",
    icon: Phone,
    valueProps: [
      "24/7 intelligent call routing",
      "Instant lead qualification",
      "Seamless handoff to sales teams",
      "Natural language understanding",
    ],
    gallery: [],
    comingSoon: true,
  },
];
