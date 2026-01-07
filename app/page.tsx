import { Apps } from "app/components/apps";
import { Logo } from "app/components/logo";

export default function Page() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-8">
        <Logo className="w-5 h-5" />
        <h1 className="text-2xl font-semibold tracking-tighter">DRS</h1>
      </div>
      <p className="mb-4">
        <span className="font-semibold">DRS</span> is a brand new, Turkish AI
        native consumer mobile app studio named after Formula 1's most powerful
        overtaking system.
      </p>
      <p className="mb-4">
        <span className="font-semibold">We are</span> a team of founders and
        seasoned experts coming from the best companies to build a global
        success story coming from Turkey.
      </p>
      <div className="my-8">
        <Apps />
      </div>
    </section>
  );
}
