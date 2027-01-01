import { withCode } from "@/lib/withCode";
import Layout from "@/components/Layout";
import { LogoTile } from "@/components/LogoTile";
import { unlink } from "@/lib/unlink";
import { type AccentColor, getProject, getProjects } from "@/lib/showcase";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata(props: ProjectProps): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) return {};
  const { description } = project;
    return {
      title: project.title,
      description,
      alternates: { canonical: `/projects/${project.slug}` },
      openGraph: {
        title: project.title,
        description,
        url: `/projects/${project.slug}`,
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: project.title,
        description,
      },
    };
}

type ProjectParams = {
  slug: string;
};

type ProjectProps = {
  params: Promise<ProjectParams>;
};

const ACCENT_BG: Record<AccentColor, string> = {
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  "brand-violet": "bg-brand-violet text-zinc-950",
};

export default async function Project(props: ProjectProps) {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) notFound();
  const { color, image } = project;
  const projectLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `https://vincevella.com/projects/${project.slug}`,
    ...(image ? { image: new URL(image.src, "https://vincevella.com").href } : {}),
    author: {
      "@type": "Person",
      name: "Vincent Vella",
      url: "https://vincevella.com",
    },
    keywords: project.stack.join(", "),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vincevella.com" },
      { "@type": "ListItem", position: 2, name: "Projects", item: "https://vincevella.com/projects" },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://vincevella.com/projects/${project.slug}`,
      },
    ],
  };
  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <main id="main" className="flex min-h-screen flex-col items-center pb-4">
        <div className="max-w-(--breakpoint-md) w-full px-4">
          <div
            className={`neo-border neo-shadow mt-8 rounded-md px-6 py-5 ${ACCENT_BG[color]}`}
          >
            <h1 className="text-4xl font-bold md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-2 text-base font-medium md:text-lg">
              {project.description}
            </p>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                {unlink(project.link)}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            )}
          </div>
          {image && image.width < image.height ? (
            <div className="mx-auto mt-8 flex justify-center">
              <div className="neo-border relative h-[560px] aspect-[9/19.5] overflow-hidden rounded-[14%/6%] bg-card neo-shadow-lg">
                <span
                  aria-hidden
                  className="bg-foreground/30 absolute left-1/2 top-[2.5%] z-10 h-[2.5%] w-[34%] -translate-x-1/2 rounded-full"
                />
                <Image
                  className="absolute inset-0 h-full w-full object-cover"
                  src={image.src}
                  alt={`Cover for ${project.title}`}
                  width={image.width}
                  height={image.height}
                  sizes="260px"
                  priority
                />
              </div>
            </div>
          ) : image ? (
            <div className="neo-border neo-shadow bg-card mx-auto mt-8 w-fit rounded-md p-2">
              <Image
                className="block max-h-[440px] w-auto"
                src={image.src}
                alt={`Cover for ${project.title}`}
                width={image.width}
                height={image.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 500px"
                priority
              />
            </div>
          ) : null}
          <section className="max-w-prose grow space-y-4 py-8 text-lg leading-relaxed">
            {project.details.map((paragraph) => (
              <p key={paragraph}>{withCode(paragraph)}</p>
            ))}
          </section>
          <section>
            <h2 className="text-xl font-bold">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {project.stack.map((name) => (
                <li key={name} className="flex items-center gap-2.5 font-semibold">
                  <LogoTile
                    item={{ name }}
                    fill={ACCENT_BG[color]}
                    className="size-9"
                  />
                  {name}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </Layout>
  );
}

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}
