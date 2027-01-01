import { ACCENT_BG, type Project } from "@/app/projects/look";
import Link from "next/link";
import { ModelViewer } from "./ModelViewer";

/** The newest 3D print, to play with, and links to the rest. */
export function Printing({ prints }: { prints: Project[] }) {
  const [latest, ...others] = prints;
  if (!latest?.model) return null;
  return (
    <section
      aria-labelledby="printing"
      className="mt-16"
      data-sketch-label="3D printing"
      data-sketch-label-dir="below"
    >
      <h2 id="printing" className="mb-5 text-3xl font-bold">
        3D printing
      </h2>
      <div
        className={`neo-border neo-shadow-lg grid rounded-md text-zinc-950 md:grid-cols-[1fr_1.35fr] ${ACCENT_BG[latest.color]}`}
      >
        <div className="flex flex-col p-6 md:p-9">
          <h3 className="text-4xl leading-none font-bold">{latest.title}</h3>
          <p className="mt-3 text-lg leading-snug font-medium">
            {latest.description}
          </p>
          <Link
            href={`/projects/${latest.slug}`}
            className="mt-6 inline-flex h-12 items-center self-start rounded-md bg-zinc-950 px-5 font-bold text-white hover:bg-zinc-800"
          >
            How it&apos;s built
          </Link>
          {others.length > 0 && (
            <div className="mt-10 md:mt-auto md:pt-10">
              <p className="font-bold">Also designed for the printer</p>
              <ul className="mt-2 space-y-1">
                {others.map(({ slug, title }) => (
                  <li key={slug}>
                    <Link
                      href={`/projects/${slug}`}
                      className="font-medium underline decoration-2 underline-offset-4 hover:decoration-4"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <ModelViewer
          src={latest.model}
          poster={latest.image?.src}
          title={latest.title}
          className="h-[24rem] md:h-[30rem]"
        />
      </div>
    </section>
  );
}
