import { agents } from "app/data/agents";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "app/components/ui/hover-card";
import Image from "next/image";

export function Agents() {
  return (
    <div>
      {agents.map((agent) => (
        <HoverCard key={agent.slug} openDelay={200}>
          <HoverCardTrigger asChild>
            <div className="flex flex-col space-y-1 mb-4 cursor-default group">
              <div className="w-full flex flex-col md:flex-row space-x-0 md:space-x-2">
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 w-[100px] tabular-nums font-medium shrink-0 group-hover:text-foreground transition-colors">
                  <Image
                    src={agent.iconPath}
                    alt={`${agent.name} logo`}
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                  <p>{agent.name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-neutral-900 dark:text-neutral-100 tracking-tight">
                    {agent.shortDescription}
                  </p>
                  {agent.comingSoon && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          </HoverCardTrigger>
          <HoverCardContent
            className="w-80"
            align="center"
            side="right"
            sideOffset={-200}
          >
            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Image
                    src={agent.iconPath}
                    alt={`${agent.name} logo`}
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                  <h4 className="font-semibold leading-none tracking-tight text-neutral-900 dark:text-neutral-100">
                    {agent.name}
                  </h4>
                </div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  {agent.shortDescription}
                </p>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {agent.fullDescription}
              </p>
              <ul className="space-y-1.5 pt-1">
                {agent.valueProps.map((prop) => (
                  <li
                    key={prop}
                    className="text-sm text-neutral-900 dark:text-neutral-100 flex items-start gap-2"
                  >
                    <span className="block h-1 w-1 rounded-full bg-neutral-900 dark:bg-neutral-100 mt-2 shrink-0" />
                    {prop}
                  </li>
                ))}
              </ul>
            </div>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  );
}
