import { Agents } from "app/components/agents";

export const metadata = {
  title: "Agents",
  description: "Explore our AI agents and solutions.",
};

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
        Our Agents
      </h1>
      <Agents />
    </section>
  );
}

