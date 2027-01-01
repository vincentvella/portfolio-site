import { Badge } from "@/components/Badge";
import Layout from "@/components/Layout";
import { StampedHeader } from "@/components/StampedHeader";
import { type AccentColor, getProjects } from "@/lib/showcase";
import Image from "next/image";
import Link from "next/link";

const ACCENT_BG: Record<AccentColor, string> = {
  primary: "bg-primary",
  accent: "bg-accent",
  secondary: "bg-secondary",
  "brand-violet": "bg-brand-violet",
};

// Never the color of the card's own backdrop, which it overlaps.
const TAPE_BG: Record<AccentColor, string> = {
  primary: "bg-brand-violet",
  accent: "bg-secondary",
  secondary: "bg-primary",
  "brand-violet": "bg-accent",
};

const TAPE_RIPS = [
  "tape-rip-1",
  "tape-rip-2",
  "tape-rip-3",
  "tape-rip-4",
  "tape-rip-5",
  "tape-rip-6",
];

const TAPE_WIDTHS = ["w-36", "w-40", "w-44", "w-48"];

const TAPE_ROTATIONS_DEG = [-10, -6, -3, 3, 6, 10];

const TAPE_X_OFFSETS_PX = [-6, -3, 0, 3, 6];

const CARD_TILTS = ["-1deg", "-0.5deg", "0.5deg", "1deg"];

function hash(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default async function Projects() {
  const projects = await getProjects();
  // With-image projects come first; within each group, newest first.
  const sortedProjects = projects.sort((a, b) => {
    const aHasImage = Boolean(a.image);
    const bHasImage = Boolean(b.image);
    if (aHasImage !== bHasImage) return aHasImage ? -1 : 1;
    return b.date.localeCompare(a.date);
  });
  return (
    <Layout>
      <main id="main" className="flex min-h-screen flex-col items-center pb-4">
        <div className="max-w-(--breakpoint-lg) w-full px-4">
          <StampedHeader
            title="Projects"
            subtitle="Things I've built, broken, and shipped"
          />
          <div
            className="grid gap-x-10 gap-y-14 sm:grid-cols-2"
            data-sketch-label="projects grid"
            data-sketch-label-dir="below"
          >
            {sortedProjects.map((project, index) => {
              // The newest one leads, twice as wide.
              const leads = index === 0;
              const seed = hash(project.slug);
              const tilt = CARD_TILTS[seed % CARD_TILTS.length];
              const tapeRip = TAPE_RIPS[(seed >> 2) % TAPE_RIPS.length];
              const tapeWidth = TAPE_WIDTHS[(seed >> 4) % TAPE_WIDTHS.length];
              const tapeRotationDeg =
                TAPE_ROTATIONS_DEG[(seed >> 6) % TAPE_ROTATIONS_DEG.length];
              const tapeOffsetPx =
                TAPE_X_OFFSETS_PX[(seed >> 8) % TAPE_X_OFFSETS_PX.length];
              return (
                <Link
                  key={project.slug}
                  href={`projects/${project.slug}`}
                  className={leads ? "block sm:col-span-2" : "block"}
                  style={{ rotate: leads ? undefined : tilt }}
                >
                  <article className="neo-border neo-shadow-lg neo-press bg-card relative rounded-sm p-3 pb-6">
                    <span
                      aria-hidden
                      data-tape
                      className={`${TAPE_BG[project.color]} ${tapeRip} ${tapeWidth} tape-hatch absolute -top-4 left-1/2 z-10 h-9`}
                      style={{
                        translate: `calc(-50% + ${tapeOffsetPx}px) 0`,
                        rotate: `${tapeRotationDeg}deg`,
                      }}
                    />
                    <div className={`neo-border relative w-full overflow-hidden ${leads ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]"} ${ACCENT_BG[project.color]}`}>
                      {project.image ? (
                        project.image.width < project.image.height ? (
                          <div className="flex h-full w-full items-center justify-center p-3">
                            <div className="neo-border relative aspect-[9/19.5] h-[92%] overflow-hidden rounded-[14%/6%] bg-card">
                              <span
                                aria-hidden
                                className="bg-foreground/30 absolute left-1/2 top-[2.5%] z-10 h-[2.5%] w-[34%] -translate-x-1/2 rounded-full"
                              />
                              <Image
                                className="object-cover"
                                src={project.image.src}
                                alt={`Cover for ${project.title}`}
                                sizes="(max-width: 640px) 50vw, 200px"
                                fill
                              />
                            </div>
                          </div>
                        ) : (
                          <Image
                            className="object-cover object-top"
                            src={project.image.src}
                            alt={`Cover for ${project.title}`}
                            sizes={leads ? "(max-width: 1024px) 100vw, 1000px" : "(max-width: 640px) 100vw, 480px"}
                            priority={leads}
                            fill
                          />
                        )
                      ) : (
                        <ul className="flex h-full w-full flex-row flex-wrap content-center items-center justify-center gap-1.5 p-4">
                          {project.stack.slice(0, 6).map((item) => (
                            <li key={item}>
                              <Badge look="neo" variant="outline">
                                {item}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="mt-4 px-1">
                      <h2 className="text-2xl font-bold leading-tight">
                        {project.title}
                      </h2>
                      <p className="text-muted-foreground mt-1 leading-snug">
                        {project.description}
                      </p>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </Layout>
  );
}
