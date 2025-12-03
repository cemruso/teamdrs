import { notFound } from "next/navigation";
import { agents } from "app/data/agents";
import { baseUrl } from "app/sitemap";
import Image from "next/image";

export async function generateStaticParams() {
  return agents.map((agent) => ({
    slug: agent.slug,
  }));
}

export function generateMetadata({ params }) {
  const agent = agents.find((agent) => agent.slug === params.slug);
  if (!agent) {
    return;
  }

  const { name, shortDescription } = agent;
  const ogImage = `${baseUrl}/og?title=${encodeURIComponent(name)}`;

  return {
    title: name,
    description: shortDescription,
    openGraph: {
      title: name,
      description: shortDescription,
      type: "website",
      url: `${baseUrl}/agents/${agent.slug}`,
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

export default function Agent({ params }) {
  const agent = agents.find((agent) => agent.slug === params.slug);

  if (!agent) {
    notFound();
  }

  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <Image
          src={agent.iconPath}
          alt={`${agent.name} logo`}
          width={32}
          height={32}
          className="h-8 w-8"
        />
        <h1 className="title font-semibold text-2xl tracking-tighter">
          {agent.name}
        </h1>
        {agent.comingSoon && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-neutral-100 text-foreground dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
            Coming Soon
          </span>
        )}
      </div>
      <div className="flex justify-between items-center mt-2 mb-8 text-sm">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {agent.shortDescription}
        </p>
      </div>
      <article className="prose">
        <p className="text-base leading-relaxed mb-6">
          {agent.fullDescription}
        </p>
        <h2 className="font-semibold text-xl mb-4 tracking-tight">
          Key Features
        </h2>
        <ul className="space-y-2 mb-6">
          {agent.valueProps.map((prop) => (
            <li key={prop} className="flex items-start gap-3">
              <span className="block h-1.5 w-1.5 rounded-full bg-foreground mt-2 shrink-0" />
              <span>{prop}</span>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}

