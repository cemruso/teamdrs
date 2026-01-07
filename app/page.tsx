import { Apps } from "app/components/apps";
import { Logo } from "app/components/logo";

export default function Page() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-8">
        <Logo className="w-5 h-5" />
        <h1 className="text-2xl font-semibold tracking-tighter">
          DRS App Studio
        </h1>
      </div>
      <p className="mb-4 text-muted-foreground">
        DRS is a Turkish{" "}
        <span className="font-semibold text-foreground">
          AI-native consumer mobile app studio
        </span>
        , named after Formula 1's most powerful overtaking system. Founded by
        seasoned experts from{" "}
        <span className="font-semibold text-foreground">
          Alictus, xAI, P&G, and Kolektif House
        </span>
        , we combine{" "}
        <span className="font-semibold text-foreground">
          deep product mastery
        </span>{" "}
        with{" "}
        <span className="font-semibold text-foreground">rapid execution</span>{" "}
        to capitalize on the surge in AI consumer applications.
      </p>
      <div className="my-8">
        <Apps />
      </div>
    </section>
  );
}
