import { Agents } from "app/components/agents";
import { Logo } from "app/components/logo";

export default function Page() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-8">
        <Logo className="w-5 h-5" />
        <h1 className="text-2xl font-semibold tracking-tighter">
          Untethered AI Labs
        </h1>
      </div>
      <p className="mb-4 text-muted-foreground">
        We build{" "}
        <span className="font-semibold text-foreground">
          disruptive AI solutions
        </span>{" "}
        that are{" "}
        <span className="font-semibold text-foreground">not tethered</span> to
        the <span className="font-semibold text-foreground">status quo</span>.
        We enable companies to keep up with the cutting edge by flexibly
        building and implementing{" "}
        <span className="font-semibold text-foreground">
          AI native solutions
        </span>
        . We focus on{" "}
        <span className="font-semibold text-foreground">KPIs and outcomes</span>{" "}
        above everything else, delivering{" "}
        <span className="font-semibold text-foreground">
          zero-touch implementations
        </span>{" "}
        in <span className="font-semibold text-foreground">fast sprints</span>.
      </p>
      <div className="my-8">
        <Agents />
      </div>
    </section>
  );
}
