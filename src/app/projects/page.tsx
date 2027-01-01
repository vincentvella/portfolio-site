import Layout from "@/components/Layout";
import { StampedHeader } from "@/components/StampedHeader";
import { getProjects } from "@/lib/showcase";
import { isWide, newestFirst, type Project } from "./look";
import { ProjectCard } from "./ProjectCard";

/** The newest wide picture across the top, then rows of one wide and one narrow, swapping sides. */
function arrange(projects: Project[]) {
  const [lead, ...wide] = projects.filter(isWide);
  const narrow = projects.filter((project) => !isWide(project));
  const rows = wide.slice(0, narrow.length).flatMap((project, i) => {
    const row = [
      { project, span: "md:col-span-4" },
      { project: narrow[i], span: "md:col-span-2" },
    ];
    return i % 2 ? row.reverse() : row;
  });
  const left = wide.slice(narrow.length);
  return [
    ...(lead ? [{ project: lead, span: "md:col-span-6" }] : []),
    ...rows,
    ...left.map((project, i) => ({
      project,
      // Two to a row, and the last one alone if they're odd.
      span:
        left.length % 2 && i === left.length - 1
          ? "md:col-span-6"
          : "md:col-span-3",
    })),
    ...narrow
      .slice(wide.length)
      .map((project) => ({ project, span: "md:col-span-2" })),
  ];
}

export default async function Projects() {
  const all = (await getProjects()).sort(newestFirst);
  const prints = all.filter(({ model }) => model);
  // Three to a row, with any left over sharing the first one.
  const first = prints.length % 3;
  return (
    <Layout>
      <main id="main" className="flex min-h-screen flex-col items-center pb-4">
        <div className="w-full max-w-(--breakpoint-lg) px-4">
          <StampedHeader
            title="Projects"
            subtitle={
              prints.length ? (
                <>
                  Things I&apos;ve built, broken, and shipped, and a few{" "}
                  <a
                    href="#3d-printing"
                    className="text-foreground font-medium underline decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    3D prints
                  </a>
                </>
              ) : (
                "Things I've built, broken, and shipped"
              )
            }
          />
          <div
            className="grid gap-x-8 gap-y-14 md:grid-cols-6"
            data-sketch-label="projects grid"
            data-sketch-label-dir="below"
          >
            {arrange(all.filter(({ model }) => !model)).map((card, index) => (
              <ProjectCard
                key={card.project.slug}
                leads={index === 0}
                {...card}
              />
            ))}
          </div>
          {prints.length > 0 && (
            <section id="3d-printing" className="mt-24 scroll-mt-28">
              <h2 className="text-4xl font-bold md:text-5xl">3D printing</h2>
              <p className="text-muted-foreground mt-3 mb-12 max-w-prose text-lg leading-snug">
                Things I&apos;ve designed for the printer at home. Open one to
                turn the model around and take it apart.
              </p>
              <div className="grid gap-x-8 gap-y-14 md:grid-cols-6">
                {prints.map((project, index) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    span={
                      index >= first
                        ? "md:col-span-2"
                        : first === 1
                          ? "md:col-span-6"
                          : "md:col-span-3"
                    }
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </Layout>
  );
}
