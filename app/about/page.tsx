import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "We build AI solutions that aren't tethered to the status quo. We enable companies to keep up with the cutting edge by flexibly building and implementing AI-native solutions.",
};

export default function AboutPage() {
  return (
    <section>
      <h1 className="font-semibold text-2xl tracking-tighter mb-8">
        About Untethered Labs
      </h1>
      <article className="prose">
        <p className="text-lg">
          We build AI solutions that create real business impact—fast.
        </p>

        <h2>Our Edge</h2>
        <p>
          We're <strong>not tethered</strong> to existing products, legacy
          approaches, or static solutions. AI moves too fast to get locked in.
          We help companies stay at the cutting edge by building and
          implementing AI-native solutions with speed and flexibility.
        </p>

        <h2>Our Approach</h2>
        <p>
          We focus on <strong>KPIs and outcomes</strong> above everything else.
        </p>
        <p>Our process is designed for speed and impact:</p>
        <ol>
          <li>
            <strong>Engage & Diagnose</strong> — We analyze the value chain to
            find the biggest opportunity gaps.
          </li>
          <li>
            <strong>KPI Uplift</strong> — We identify where AI can create the
            most significant measurable improvement.
          </li>
          <li>
            <strong>Fast Implementation</strong> — We ship solutions in
            extremely fast sprints.
          </li>
          <li>
            <strong>Zero-Touch</strong> — Delivered with minimal involvement
            required from your team.
          </li>
        </ol>
      </article>
    </section>
  );
}

