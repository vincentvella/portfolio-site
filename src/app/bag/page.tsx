import Layout from "@/components/Layout";
import { getBags } from "@/lib/showcase";
import { Metadata } from "next";
import Link from "next/link";
import { BagBody } from "./BagBody";
import { BagHero } from "./BagHero";
import { StampedHeader } from "@/components/StampedHeader";

export async function generateMetadata(): Promise<Metadata> {
  const [latest] = await getBags();
  const year = latest?.year ?? new Date().getFullYear();
  const description =
    latest?.tagline ??
    "What I am actually using this year — languages, tools, infra, and hardware.";
  return {
    title: `What's in my bag — ${year}`,
    description,
    alternates: { canonical: "/bag" },
    openGraph: {
      title: `What's in my bag — ${year}`,
      description,
      url: "/bag",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `What's in my bag — ${year}`,
      description,
    },
  };
}

export default async function BagPage() {
  const all = await getBags();
  const latest = all[0] ?? null;
  const archive = all.slice(1);

  if (!latest) {
    return (
      <Layout>
        <main id="main" className="flex min-h-screen flex-col items-center pb-4">
          <div className="max-w-(--breakpoint-lg) w-full px-4">
            <StampedHeader title="What's in my bag" subtitle="Coming soon" />
          </div>
        </main>
      </Layout>
    );
  }

  const bagLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `What's in my bag — ${latest.year}`,
    description:
      latest.tagline ?? "What I am actually using this year.",
    url: "https://vincevella.com/bag",
    datePublished: `${latest.year}-01-01`,
    author: {
      "@type": "Person",
      name: "Vincent Vella",
      url: "https://vincevella.com",
    },
  };
  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bagLd) }}
      />
      <main id="main" className="flex min-h-screen flex-col items-center pb-4">
        <div className="max-w-(--breakpoint-lg) w-full px-4">
          <BagHero bag={latest} />
          <BagBody bag={latest} />
          {archive.length > 0 && (
            <section className="mt-16 mb-4 border-t-2 border-foreground pt-6">
              <h3 className="font-display text-xl font-bold">Archive</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {archive.map((bag) => (
                  <li key={bag.year}>
                    <Link
                      href={`/bag/${bag.year}`}
                      className="neo-border neo-shadow-sm neo-press bg-card inline-flex items-center rounded-md px-3 py-1.5 text-sm font-bold"
                    >
                      {bag.year}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
    </Layout>
  );
}
