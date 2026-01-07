import { apps } from "app/data/apps";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "app/components/ui/hover-card";
import Image from "next/image";
import Link from "next/link";

export function Apps() {
  return (
    <div>
      {apps.map((app) => (
        <HoverCard key={app.slug} openDelay={200}>
          <HoverCardTrigger asChild>
            <Link
              href={`/apps/${app.slug}`}
              className="flex flex-col space-y-1 mb-4 cursor-pointer group"
            >
              <div className="w-full flex flex-row justify-start space-x-0 md:space-x-2">
                <div className="flex items-center gap-2 md:gap-5 text-foreground  w-[112px] md:w-[124px] tabular-nums font-medium shrink-0 transition-colors">
                  <Image
                    src={app.iconPath}
                    alt={`${app.name} logo`}
                    width={16}
                    height={16}
                    className="h-4 w-4 grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all"
                  />
                  <p>{app.name}</p>
                </div>
                <div className="flex items-center gap-2 w-full">
                  <p className="text-foreground tracking-tight line-clamp-1">
                    {app.shortDescription}
                  </p>
                  {app.comingSoon && (
                    <span className="inline-flex shrink-0 items-center px-2 py-0.5 rounded text-xs font-medium bg-secondary text-secondary-foreground border border-border">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </HoverCardTrigger>
          <HoverCardContent
            className="w-80"
            align="center"
            side="right"
            sideOffset={-200}
          >
            <div className="space-y-3">
              <div className="space-y-3">
                <div className="flex flex-col gap-4">
                  <Image
                    src={app.iconPath}
                    alt={`${app.name} logo`}
                    width={20}
                    height={20}
                    className="h-5 w-5 mb-2"
                  />
                  <h4 className="font-semibold leading-none tracking-tight text-foreground">
                    {app.name}
                  </h4>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {app.shortDescription}
                </p>
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                {app.fullDescription}
              </p>
              {app.metrics && (
                <div className="flex gap-3 pt-1">
                  {app.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <p className="text-lg font-semibold text-foreground">
                        {metric.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <ul className="space-y-1.5 pt-1">
                {app.valueProps.map((prop) => (
                  <li
                    key={prop}
                    className="text-sm text-foreground flex items-start gap-2"
                  >
                    <span className="block h-1 w-1 rounded-full bg-foreground mt-2 shrink-0" />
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
