import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "DRS is a Turkish AI-native consumer mobile app studio, combining deep product mastery with rapid execution to capitalize on the surge in AI consumer applications.",
};

export default function AboutPage() {
  return (
    <section>
      <h1 className="font-semibold text-2xl tracking-tighter mb-8">
        About Team DRS
      </h1>
      <article className="prose">
        <p className="text-lg">
          DRS is building a global success story from Turkey—combining deep
          product mastery with rapid execution.
        </p>

        <h2>Market Opportunity</h2>
        <p>
          The timing for AI consumer apps has never been better. Non-gaming
          mobile apps are experiencing <strong>20–27% year-over-year</strong>{" "}
          revenue growth, significantly outperforming the gaming sector. The era
          of cheap customer acquisition is over—winning today requires{" "}
          <strong>deep product mastery</strong>. AI consumer applications are
          becoming the dominant growth engine.
        </p>

        <h2>Our Operating Ethos</h2>
        <p>
          <strong>Speed of Execution</strong> — Team assembled in September,
          Glow launched in October, 60% one-month ROAS achieved by December—all
          within four months.
        </p>
        <p>
          <strong>Monetization-First Architecture</strong> — Strong in-app
          purchase mechanics, multiple subscription strategies, and credit-based
          economies designed from day one.
        </p>
        <p>
          <strong>Data-Driven Optimization</strong> — Obsessive A/B testing of
          pricing, onboarding, paywalls, offers, and content execution to
          identify the highest-performing variants, fast.
        </p>

        <h2>Leadership</h2>
        <ul>
          <li>
            <strong>Osman Elsöz</strong> — Co-Founder, CEO. Ex-Alictus VP of
            Data & BI with $100M+ exit experience. Ex-P&G. Founder of Sapiens.
          </li>
          <li>
            <strong>Talha Alver</strong> — Co-Founder, Growth. Ex-Alictus VP of
            Marketing. 500M+ installs, $100M+ revenue & UA. Ex-xAI, Ex-P&G.
          </li>
          <li>
            <strong>Ahmet Onur</strong> — Founding Partner. CEO of Kolektif
            House, leading a 230-person team with $35M ARR profitable business.
          </li>
        </ul>
      </article>
    </section>
  );
}
