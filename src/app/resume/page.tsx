import { Metadata } from "next";
import Link from "next/link";
import { CommandMenu } from "@/components/CommandMenu";
import { ContactMethodIcon } from "@/components/ContactMethodIcon";
import Layout from "@/components/Layout";
import { formatSpan } from "@/lib/dates";
import {
  getCareerYears,
  getCompanies,
  getProfile,
  getProjects,
} from "@/lib/showcase";
import { unlink } from "@/lib/unlink";
import { withCode } from "@/lib/withCode";
import { PrintButton } from "./PrintButton";
import "@/styles/print.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Vince Vella — Lead Software Engineer focused on cross-platform mobile, full-stack TypeScript, and Go.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume — Vince Vella",
    description:
      "Resume of Vince Vella — Lead Software Engineer focused on cross-platform mobile, full-stack TypeScript, and Go.",
    url: "/resume",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume — Vince Vella",
    description:
      "Resume of Vince Vella — Lead Software Engineer focused on cross-platform mobile, full-stack TypeScript, and Go.",
  },
};

const PERSONAL_INFO = {
  name: "Vince Vella",
  location: "Oxford, PA, USA",
};

const MUTED = "text-zinc-700";

function Section({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <section className="border-t-2 border-zinc-950 pt-3">
      <h2 className="mb-4 text-2xl font-bold break-after-avoid print:mb-2 print:text-lg">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul
      className={`mt-2 list-outside list-disc space-y-1 pl-5 leading-snug marker:text-zinc-950 print:mt-1 print:space-y-0.5 ${MUTED}`}
    >
      {items.map((item) => (
        <li key={item}>{withCode(item)}</li>
      ))}
    </ul>
  );
}

export default async function Resume() {
  const [projects, companies, careerYears, profile] = await Promise.all([
    getProjects(),
    getCompanies(),
    getCareerYears(),
    getProfile(),
  ]);
  const onResume = projects.filter(({ bullets }) => bullets.length).reverse();
  const { contacts, education, hobbies, languages, skills, summary, tools } =
    profile;

  return (
    <Layout className="print:hidden">
      <main
        id="main"
        className="mx-auto w-full max-w-(--breakpoint-lg) px-4 pt-4 pb-10 md:pt-8 print:max-w-none print:p-0"
      >
        <div className="mb-5 flex justify-end print:hidden">
          <PrintButton />
        </div>
        {/* Paper is white in every theme, so its colors are fixed. */}
        <article className="rounded-md border-2 border-zinc-950 bg-white text-[0.9375rem] text-zinc-950 shadow-[8px_8px_0_0_var(--color-brand-violet)] print:border-0 print:shadow-none">
          <header className="bg-primary flex flex-wrap items-end justify-between gap-x-10 gap-y-6 rounded-t-sm border-b-2 border-zinc-950 px-5 py-7 md:px-10 md:py-9 print:border-0 print:bg-transparent print:p-0 print:pb-3">
            <div>
              <h1 className="text-5xl leading-none font-bold md:text-6xl print:text-4xl">
                {PERSONAL_INFO.name}
              </h1>
              <p className="mt-3 text-xl font-semibold print:mt-2 print:text-base">
                {companies[0].jobs[0].title}
              </p>
              <p>{PERSONAL_INFO.location}</p>
            </div>
            <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2 print:grid-cols-2 print:gap-y-1">
              {contacts.map(({ title, url }) => (
                <li key={title} className={title === "X" ? "print:hidden" : ""}>
                  <a
                    href={url}
                    className="flex items-center gap-2 font-medium decoration-2 underline-offset-4 hover:underline dark:[&_img]:invert-0"
                  >
                    <span aria-hidden className="grid w-5 place-items-center">
                      <ContactMethodIcon method={title.toLowerCase()} />
                    </span>
                    {title === "Phone" ? (
                      <>
                        <span className="print:hidden">Call me</span>
                        <span className="hidden print:inline">
                          {unlink(url)}
                        </span>
                      </>
                    ) : (
                      unlink(url)
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <div className="space-y-10 px-5 py-8 md:px-10 md:py-10 print:space-y-4 print:p-0">
            <p className="max-w-[70ch] text-lg leading-relaxed text-pretty print:max-w-none print:text-sm print:leading-snug">
              {summary.replaceAll("{years}", String(careerYears))}
            </p>

            <div className="grid gap-x-12 gap-y-10 md:grid-cols-[2fr_1fr] print:grid-cols-[2.3fr_1fr] print:gap-x-7">
              <div className="space-y-10 print:space-y-4">
                <Section title="Work experience">
                  <ol className="space-y-8 print:space-y-3">
                    {companies.map(({ name, jobs }) => (
                      <li key={name}>
                        <h3 className="text-xl leading-tight font-bold print:text-base">
                          <a
                            href={jobs[0].website}
                            className="decoration-2 underline-offset-4 hover:underline"
                          >
                            {name}
                          </a>
                        </h3>
                        <p className={MUTED}>
                          {jobs[0].location}
                          {jobs[0].remote && " (remote)"}
                        </p>
                        {jobs.map((job) => (
                          <div
                            key={job.title}
                            className="mt-4 break-inside-avoid first-of-type:mt-3 print:mt-2 print:first-of-type:mt-1"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                              <h4 className="text-base font-bold">
                                {job.title}
                              </h4>
                              <p className="font-medium tabular-nums">
                                {formatSpan(job.start, job.end)}
                              </p>
                            </div>
                            <Bullets items={job.bullets} />
                          </div>
                        ))}
                      </li>
                    ))}
                  </ol>
                </Section>
                <Section title="Education">
                  {education.map(({ degree, location, title }) => (
                    <div key={title}>
                      <h3 className="text-base font-bold">{title}</h3>
                      <p className={MUTED}>{location}</p>
                      <p className="mt-1">{degree}</p>
                    </div>
                  ))}
                </Section>
              </div>

              <div className="space-y-10 print:space-y-4">
                <Section title="Skills">
                  <ul className="space-y-1.5 leading-snug print:space-y-0.5">
                    {skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </Section>
                <Section title="Languages">
                  <dl className="space-y-3 leading-snug print:space-y-1.5">
                    {languages.map(({ level, names }) => (
                      <div key={level}>
                        <dt className="font-bold">{level}</dt>
                        <dd>{names.join(", ")}</dd>
                      </div>
                    ))}
                  </dl>
                </Section>
                <Section title="Frameworks and tools">
                  <p className="leading-relaxed print:leading-snug">
                    {tools.join(", ")}
                  </p>
                </Section>
                <Section title="Hobbies and interests">
                  <ul className="space-y-1.5 leading-snug print:space-y-0.5">
                    {hobbies.map((hobby) => (
                      <li key={hobby}>{hobby}</li>
                    ))}
                  </ul>
                </Section>
              </div>
            </div>

            <Section title="Projects">
              <ul className="-mb-8 gap-x-12 md:columns-2 print:-mb-3 print:columns-2 print:gap-x-7">
                {onResume.map((project) => (
                  <li
                    key={project.slug}
                    className="break-inside-avoid pb-8 print:pb-3"
                  >
                    <h3 className="text-xl leading-tight font-bold print:text-base">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="underline decoration-2 underline-offset-4 print:no-underline"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="font-medium">{project.description}</p>
                    <Bullets items={project.bullets} />
                    <p className="mt-2 text-sm print:mt-1">
                      <span className="font-bold">Built with</span>{" "}
                      {project.stack.join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </article>
        <CommandMenu
          links={[
            { url: "https://vincevella.com", title: "Personal Website" },
            ...contacts
              .filter(({ type }) => type === "social")
              .map(({ title, url }) => ({ title, url })),
          ]}
        />
      </main>
    </Layout>
  );
}
