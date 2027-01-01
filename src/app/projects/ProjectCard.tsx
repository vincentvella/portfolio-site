import { LogoTile } from "@/components/LogoTile";
import { withLogos } from "@/lib/logos";
import Image from "next/image";
import Link from "next/link";
import { ACCENT_BG, isWide, type Project, TAPE_BG } from "./look";

const TAPE_RIPS = [
  "tape-rip-1",
  "tape-rip-2",
  "tape-rip-3",
  "tape-rip-4",
  "tape-rip-5",
  "tape-rip-6",
];

const TAPE_WIDTHS = ["w-28", "w-32", "w-36", "w-40"];

const TAPE_ROTATIONS_DEG = [-10, -6, -3, 3, 6, 10];

const TAPE_X_OFFSETS_PX = [-6, -3, 0, 3, 6];

const CARD_TILTS = ["-1deg", "-0.5deg", "0.5deg", "1deg"];

function hash(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function Cover({ leads, project }: { leads: boolean; project: Project }) {
  const { color, image, model, stack, title } = project;
  const frame = `neo-border relative w-full overflow-hidden ${ACCENT_BG[color]}`;
  if (!image) {
    return (
      <div
        className={`${frame} flex min-h-64 grow flex-wrap content-center items-center justify-center gap-3 p-6`}
      >
        {withLogos(stack).map((name, i) => (
          <LogoTile
            key={name}
            item={{ name }}
            fill="bg-card"
            className={`size-20 rounded-xl ${i % 2 ? "rotate-6" : "-rotate-6"}`}
          />
        ))}
      </div>
    );
  }
  if (!isWide(project)) {
    return (
      <div className={`${frame} aspect-[4/5] grow md:aspect-auto`}>
        <div className="neo-border bg-card absolute top-8 left-1/2 aspect-[9/19.5] w-[72%] -translate-x-1/2 overflow-hidden rounded-[14%/6%]">
          <Image
            className="object-cover"
            src={image.src}
            alt={`${title} on a phone`}
            sizes="(min-width: 768px) 220px, 70vw"
            fill
          />
        </div>
      </div>
    );
  }
  if (model) {
    return (
      <div className={`${frame} aspect-[4/3] grow`}>
        <Image
          className="object-contain p-3"
          src={image.src}
          alt={`3D model of ${title}`}
          sizes="(min-width: 768px) 480px, 100vw"
          fill
        />
      </div>
    );
  }
  return (
    <div
      className={`${frame} grow ${leads ? "aspect-[3/2] md:aspect-[2/1]" : "aspect-[3/2]"}`}
    >
      <Image
        className="object-cover object-top"
        src={image.src}
        alt={`Screenshot of ${title}`}
        sizes={`(min-width: 768px) ${leads ? 1000 : 640}px, 100vw`}
        priority={leads}
        fill
      />
    </div>
  );
}

export function ProjectCard({
  leads = false,
  project,
  span,
}: {
  leads?: boolean;
  project: Project;
  span: string;
}) {
  const seed = hash(project.slug);
  const tapeOffsetPx =
    TAPE_X_OFFSETS_PX[(seed >> 8) % TAPE_X_OFFSETS_PX.length];
  const tapeRotationDeg =
    TAPE_ROTATIONS_DEG[(seed >> 6) % TAPE_ROTATIONS_DEG.length];
  const Title = project.model ? "h3" : "h2";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`block ${span}`}
      style={{
        rotate: leads ? undefined : CARD_TILTS[seed % CARD_TILTS.length],
      }}
    >
      <article className="neo-border neo-shadow-lg neo-press bg-card relative flex h-full flex-col rounded-sm p-3">
        <span
          aria-hidden
          data-tape
          className={`${TAPE_BG[project.color]} ${TAPE_RIPS[(seed >> 2) % TAPE_RIPS.length]} ${TAPE_WIDTHS[(seed >> 4) % TAPE_WIDTHS.length]} tape-hatch absolute -top-4 left-1/2 z-10 h-9`}
          style={{
            translate: `calc(-50% + ${tapeOffsetPx}px) 0`,
            rotate: `${tapeRotationDeg}deg`,
          }}
        />
        <Cover leads={leads} project={project} />
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-1 pt-4 pb-2">
          <div>
            <Title
              className={`leading-tight font-bold ${leads ? "text-3xl md:text-4xl" : "text-2xl"}`}
            >
              {project.title}
            </Title>
            <p className="text-muted-foreground mt-1 leading-snug">
              {project.description}
            </p>
          </div>
          {project.image && (
            <div className="flex gap-1.5">
              {withLogos(project.stack)
                .slice(0, 6)
                .map((name) => (
                  <LogoTile
                    key={name}
                    item={{ name }}
                    fill="bg-card"
                    className="size-8 rounded-md"
                  />
                ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
