import { getPress } from "@/lib/showcase";
import { FormattedDateString } from "./FormattedDateString";
import Image from "next/image";

const PIN_COLORS = [
  "bg-secondary",
  "bg-primary",
  "bg-accent",
  "bg-brand-violet",
];

const TILTS = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[0.5deg]"];

function publicationFromUrl(url: string): string {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export const PressCoverage = async () => {
  const press = await getPress();
  return (
    <section
      aria-labelledby="press"
      className="mt-16"
      data-sketch-label="press coverage"
      data-sketch-label-dir="below"
    >
      <h2 id="press" className="mb-8 text-3xl font-bold">
        Press
      </h2>
      <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {press.map((item, index) => {
            const { date, title, url, description, image } = item;
            const publication = publicationFromUrl(url);
            const pinColor = PIN_COLORS[index % PIN_COLORS.length];
            const tilt = TILTS[index % TILTS.length];
            const articleLd = {
              "@context": "https://schema.org",
              "@type": "NewsArticle",
              headline: title,
              description,
              datePublished: date,
              url,
              ...(publication ? { publisher: { "@type": "Organization", name: publication } } : {}),
              ...(image
                ? { image: new URL(image, "https://vincevella.com").href }
                : {}),
              about: {
                "@type": "Person",
                name: "Vincent Vella",
                url: "https://vincevella.com",
              },
            };
            return (
              <li key={url} className="text-pretty">
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
                />
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`neo-border neo-shadow neo-press bg-card relative block h-full ${tilt} rounded-sm p-4 pt-6`}
                >
                  <span
                    aria-hidden
                    className={`push-pin absolute -top-2 left-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full ${pinColor}`}
                  />
                  <div className="flex flex-col gap-4 sm:flex-row">
                    {image ? (
                      <div className="relative h-40 w-full sm:h-24 sm:w-32 sm:min-w-32 sm:shrink-0">
                        <Image
                          className="neo-border rounded-sm"
                          src={image}
                          alt={`${title} preview`}
                          sizes="(min-width: 640px) 128px, 100vw"
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <div className="text-muted-foreground mb-1.5 flex flex-wrap gap-x-3 text-sm tabular-nums">
                        {publication ? <span>{publication}</span> : null}
                        <FormattedDateString date={date} />
                      </div>
                      <h3 className="font-display text-xl font-bold leading-tight">
                        {title}
                      </h3>
                      <p className="text-muted-foreground mt-2 text-sm">
                        {description}
                      </p>
                    </div>
                  </div>
                </a>
              </li>
            );
          })}
      </ul>
    </section>
  );
};
