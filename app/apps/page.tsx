import { Apps } from "app/components/apps";

export const metadata = {
  title: "Apps",
  description: "Explore our AI-powered consumer mobile apps.",
};

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Our Apps</h1>
      <Apps />
    </section>
  );
}
