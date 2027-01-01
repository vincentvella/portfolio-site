import { withCode } from "@/lib/withCode";
import Layout from "@/components/Layout";
import { LogoTile } from "@/components/LogoTile";
import { ModelViewer } from "@/components/ModelViewer";
import { unlink } from "@/lib/unlink";
import { withLogos } from "@/lib/logos";
import { getProject, getProjects } from "@/lib/showcase";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ACCENT_BG,
  isWide,
  newestFirst,
  type Project,
  TAPE_BG,
} from "../look";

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

/** The screenshot, or the project's logos if it has none, to sit on its backdrop. */
function Cover({ project }: { project: Project }) {
  const { color, image, model, stack, title } = project;
  if (model) {
    return (
      <ModelViewer
        src={model}
        poster={image?.src}
        title={title}
        className="h-[26rem] md:h-[34rem]"
      />
    );
  }
  if (!image) {
    return (
      <div className="flex flex-wrap justify-center gap-4 py-10 md:py-16">
        {withLogos(stack).map((name, i) => (
          <LogoTile
            key={name}
            item={{ name }}
            fill="bg-card"
            className={`size-24 rounded-2xl ${i % 2 ? "rotate-6" : "-rotate-6"}`}
          />
        ))}
      </div>
    );
  }
  if (!isWide(project)) {
    return (
      <div className="relative mx-auto h-96 w-64 overflow-hidden md:h-full md:min-h-[30rem] md:w-72">
        <div className="neo-border bg-card absolute inset-x-0 top-0 aspect-[9/19.5] overflow-hidden rounded-[14%/6%] md:top-12">
          <Image
            className="object-cover"
            src={image.src}
            alt={`${title} on a phone`}
            sizes="288px"
            priority
            fill
          />
        </div>
      </div>
    );
  }
  return (
    <div className="neo-border bg-card relative -mb-16 rounded-sm p-3">
      <span
        aria-hidden
        data-tape
        className={`${TAPE_BG[color]} tape-rip-3 tape-hatch absolute -top-4 left-1/2 z-10 h-9 w-36 -translate-x-1/2 -rotate-3`}
      />
      <Image
        className="neo-border h-auto w-full"
        src={image.src}
        alt={`Screenshot of ${title}`}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1024px) 900px, 100vw"
        priority
      />
    </div>
  );
}

export default async function Project(props: ProjectProps) {
  const { slug } = await props.params;
  const all = (await getProjects()).sort(newestFirst);
  const isPrint = Boolean(all.find((each) => each.slug === slug)?.model);
  const projects = all.filter(({ model }) => Boolean(model) === isPrint);
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const { color, image } = project;
  const wide = isPrint || isWide(project);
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
        <div className="max-w-(--breakpoint-lg) w-full px-4">
          <div
            className={`neo-border neo-shadow-lg mt-8 grid rounded-md px-5 pt-8 text-zinc-950 md:px-12 md:pt-12 ${ACCENT_BG[color]} ${isPrint ? "gap-y-4" : wide ? "mb-28 gap-y-10" : "gap-x-10 gap-y-8 overflow-hidden md:grid-cols-[1.2fr_1fr] md:pt-0"}`}
          >
            <div
              className={
                wide
                  ? "flex flex-wrap items-end justify-between gap-x-10 gap-y-6"
                  : "self-center md:py-12"
              }
            >
              <div>
                <h1 className="text-5xl leading-[0.95] font-bold text-balance md:text-7xl">
                  {project.title}
                </h1>
                <p className="mt-4 max-w-md text-xl leading-snug font-medium">
                  {project.description}
                </p>
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-12 items-center rounded-md bg-zinc-950 px-5 font-bold text-white hover:bg-zinc-800 ${wide ? "" : "mt-7"}`}
                >
                  {project.link.startsWith("https://apps.apple.com/")
                    ? "View on the App Store"
                    : `Visit ${unlink(project.link)}`}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
            </div>
            <Cover project={project} />
          </div>

          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-[1.9fr_1fr]">
            <section
              aria-label="About the project"
              className="max-w-prose space-y-5 text-lg leading-relaxed"
            >
              {project.details.map((paragraph) => (
                <p key={paragraph}>{withCode(paragraph)}</p>
              ))}
            </section>
            <section>
              <h2 className="text-2xl font-bold">Built with</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                {project.stack.map((name) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 font-semibold"
                  >
                    <LogoTile
                      item={{ name }}
                      fill={ACCENT_BG[color]}
                      className="size-10"
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <nav
            aria-label="More projects"
            className="mt-20 mb-6 grid items-stretch gap-5 sm:grid-cols-[auto_1fr]"
          >
            <Link
              href={isPrint ? "/projects#3d-printing" : "/projects"}
              className="neo-border neo-shadow neo-press bg-card flex items-center rounded-md px-6 py-5 text-lg font-bold"
            >
              {isPrint ? "All 3D prints" : "All projects"}
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className={`neo-border neo-shadow neo-press flex flex-wrap items-baseline gap-x-4 rounded-md px-6 py-5 text-zinc-950 ${ACCENT_BG[next.color]}`}
            >
              <span className="font-medium">Next</span>
              <span className="font-display text-3xl font-bold">
                {next.title}
              </span>
              <span className="font-medium">{next.description}</span>
            </Link>
          </nav>
        </div>
      </main>
    </Layout>
  );
}

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}
