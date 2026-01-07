import { notFound } from "next/navigation";
import { apps } from "app/data/apps";
import { baseUrl } from "app/sitemap";
import Image from "next/image";

export async function generateStaticParams() {
  return apps.map((app) => ({
    slug: app.slug,
  }));
}

export function generateMetadata({ params }) {
  const app = apps.find((app) => app.slug === params.slug);
  if (!app) {
    return;
  }

  const { name, shortDescription } = app;
  const ogImage = `${baseUrl}/og?title=${encodeURIComponent(name)}`;

  return {
    title: name,
    description: shortDescription,
    openGraph: {
      title: name,
      description: shortDescription,
      type: "website",
      url: `${baseUrl}/apps/${app.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description: shortDescription,
      images: [ogImage],
    },
  };
}

export default function AppPage({ params }) {
  const app = apps.find((app) => app.slug === params.slug);

  if (!app) {
    notFound();
  }

  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <Image
          src={app.iconPath}
          alt={`${app.name} logo`}
          width={32}
          height={32}
          className="h-8 w-8"
        />
        <h1 className="title font-semibold text-2xl tracking-tighter">
          {app.name}
        </h1>
        {app.comingSoon && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-secondary text-secondary-foreground border border-border">
            Coming Soon
          </span>
        )}
      </div>
      <div className="flex justify-between items-center mt-2 mb-8 text-sm">
        <p className="text-sm text-muted-foreground">{app.shortDescription}</p>
      </div>
      <article>
        <p className="leading-relaxed mb-6">{app.fullDescription}</p>

        {app.metrics && (
          <div className="mb-8">
            <h2 className="font-semibold text-xl mb-4 tracking-tight">
              Key Metrics
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {app.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="text-center p-4 rounded-lg bg-secondary/50 border border-border"
                >
                  <p className="text-2xl font-bold text-foreground">
                    {metric.value}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {app.valueProps.length > 0 && app.slug !== "glow" && (
          <>
            <h2 className="font-semibold text-xl mb-4 tracking-tight">
              Key Features
            </h2>
            <ul className="space-y-2 mb-6">
              {app.valueProps.map((prop) => (
                <li key={prop} className="flex items-start gap-3">
                  <span className="block h-1.5 w-1.5 rounded-full bg-foreground mt-2 shrink-0" />
                  <span>{prop}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </article>
    </section>
  );
}
