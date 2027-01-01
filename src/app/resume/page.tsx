import Layout from "@/components/Layout";
import {
  type ContactMethod,
  getCareerYears,
  getCompanies,
  getProfile,
  getProjects,
} from "@/lib/showcase";
import { ContactMethodIcon } from "@/components/ContactMethodIcon";
import Card from "@/components/Card";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import "@/styles/print.css";
import { unlink } from "@/lib/unlink";
import { Badge } from "@/components/Badge";
import { CommandMenu } from "@/components/CommandMenu";
import React from "react";
import Link from "next/link";
import { Metadata } from "next";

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

const desiredPrintContactMethods = ["email", "vellapps", "github"];

export default async function Resume() {
  const [projects, companies, careerYears, profile] = await Promise.all([
    getProjects(),
    getCompanies(),
    getCareerYears(),
    getProfile(),
  ]);
  const {
    contacts: contactMethods,
    education,
    hobbies,
    languages,
    skills,
    summary,
    tools,
  } = profile;
  const currentTitle = companies[0].jobs[0].title;
  const aboutContent = summary.replaceAll("{years}", String(careerYears));

  return (
    <Layout className="print:hidden" hideThemeSwitch>
      <main id="main" className="relative mx-auto scroll-my-12 overflow-auto p-4 md:pt-6 print:px-4 print:py-1">
        <Section className="mx-auto w-full max-w-3xl bg-white pb-8 print:pb-0">
          <div className="flex items-center justify-between">
            <div className="flex-1 space-y-1.5">
              <h1 className="text-3xl font-bold">{PERSONAL_INFO.name}</h1>
              <p className="text-prettytext-sm text-muted-foreground max-w-md">
                {currentTitle}
              </p>
              <p className="text-muted-foreground max-w-md items-center text-xs text-pretty print:hidden">
                {PERSONAL_INFO.location}
              </p>
              <p className="text-muted-foreground hidden max-w-md items-center text-xs text-pretty print:flex">
                {PERSONAL_INFO.location} |{" "}
                {unlink(
                  contactMethods.find(
                    (method) => method.title.toLowerCase() === "phone",
                  )?.url,
                )}
              </p>
              <div className="text-muted-foreground flex gap-x-1 pt-1 text-sm print:hidden">
                {contactMethods.map((method) => (
                  <Button
                    name={method.title.toLowerCase()}
                    key={method.title.toLowerCase()}
                    className="size-8"
                    aria-label={method.title}
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a href={method.url}>
                      <ContactMethodIcon method={method.title.toLowerCase()} />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
            <div className="text-muted-foreground hidden flex-col gap-x-1 text-sm print:flex">
              {contactMethods
                .reduce((acc, method) => {
                  const title = method.title.toLowerCase();
                  if (desiredPrintContactMethods.indexOf(title) >= 0) {
                    acc.push({ ...method, title });
                  }
                  return acc;
                }, [] as ContactMethod[])
                .sort(
                  (a, b) =>
                    desiredPrintContactMethods.indexOf(a.title) -
                    desiredPrintContactMethods.indexOf(b.title),
                )
                .map((method) => (
                  <div
                    key={method.title.toLowerCase()}
                    className="flex items-center"
                  >
                    <Button
                      key={method.title.toLowerCase()}
                      className="size-8 text-black"
                      size="icon"
                      asChild
                    >
                      <a href={method.url}>
                        <ContactMethodIcon
                          method={method.title.toLowerCase()}
                        />
                      </a>
                    </Button>
                    <a key={method.url} href={method.url}>
                      <span className="underline">
                        {unlink(method.url)}
                      </span>
                    </a>
                  </div>
                ))}
            </div>
          </div>
          <div className="grid grid-cols-3 md:divide-x">
            <div className="col-span-3 md:col-span-2 md:pr-6 print:col-span-2 print:mr-2 print:pr-0">
              <Section>
                <p className="text-muted-foreground pt-2 pb-2 text-sm text-pretty">
                  {aboutContent}
                </p>
              </Section>
              <Section>
                <h2 className="text-xl font-bold underline">Work Experience</h2>
                {companies.map(({ name, jobs }) => (
                  <Card key={name}>
                    <Card.Header>
                      <div className="flex">
                        <h3 className="inline-flex items-center justify-center leading-none">
                          <a
                            className="font-bold hover:underline"
                            href={jobs[0].website}
                          >
                            {name}
                          </a>
                          , {jobs[0].location}
                          <span className="inline-flex gap-x-1">
                            {jobs[0].remote && (
                              <Badge
                                variant="secondary"
                                className="ml-2 align-middle text-xs"
                              >
                                Remote
                              </Badge>
                            )}
                          </span>
                        </h3>
                      </div>
                    </Card.Header>
                    <Card.Content className="list-disk mt-2 print:mt-1">
                      {jobs.map((job) => (
                        <React.Fragment key={job.title}>
                          <div className="space-between flex items-center justify-between gap-x-2 font-semibold">
                            <h4 className="inline-flex text-base leading-none font-semibold">
                              {job.title}
                            </h4>
                            <div className="hidden text-sm tabular-nums sm:block">
                              {job.start} -{" "}
                              {job.end || "Present"}
                            </div>
                          </div>
                          <div className="text-sm font-semibold tabular-nums sm:hidden">
                            {job.start} -{" "}
                            {job.end || "Present"}
                          </div>
                          <ul className="text-muted-foreground list-outside list-disc pl-4 text-xs">
                            {job.bullets.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </React.Fragment>
                      ))}
                    </Card.Content>
                  </Card>
                ))}
              </Section>
              <Section>
                <h2 className="text-xl font-bold underline">Education</h2>
                {education.map((education) => {
                  return (
                    <Card key={education.title}>
                      <Card.Header>
                        <div className="flex items-center text-base">
                          <h3 className="leading-none font-semibold">
                            {education.title}
                          </h3>
                          <div className="hidden items-center tabular-nums sm:inline-flex">
                            <div className="hidden sm:block">,&nbsp;</div>
                            {education.location}
                          </div>
                        </div>
                      </Card.Header>
                      <Card.Content className="text-muted-foreground text-xs">
                        <div className="text-base tabular-nums sm:hidden">
                          {education.location}
                        </div>
                        {education.degree}
                      </Card.Content>
                    </Card>
                  );
                })}
              </Section>
              <Section>
                <h2 className="text-xl font-bold underline">Projects</h2>
                {projects.map((projects) => (
                  <Card key={projects.title}>
                    <Card.Header>
                      <div className="flex items-center gap-x-2 text-base">
                        <h3 className="leading-none font-semibold">
                          <Link href={`projects/${projects.slug}`}>
                            {projects.title}
                          </Link>
                        </h3>
                        <div className="hidden text-sm sm:block">
                          -&nbsp;{projects.description}
                        </div>
                      </div>
                    </Card.Header>
                    <Card.Content className="text-muted-foreground text-xs">
                      <div className="text-sm sm:hidden">
                        {projects.description}
                      </div>
                      <ul className="text-muted-foreground list-outside list-disc pl-4 text-xs">
                        {projects.bullets.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      <div className="italic">
                        <span className="underline">Stack</span>:&nbsp;
                        {projects.stack.join(", ")}
                      </div>
                    </Card.Content>
                  </Card>
                ))}
              </Section>
            </div>
            <div className="col-span-3 md:col-span-1 md:pl-6 print:col-span-1 print:pl-2">
              <Section>
                <h2 className="text-xl font-bold underline">Skills</h2>
                <ul className="space-y-1 pl-2">
                  {skills.map((skill) => {
                      return (
                        <li key={skill} className="text-xs">
                          {skill}
                        </li>
                      );
                    })}
                </ul>
              </Section>
              <Section>
                <h2 className="text-xl font-bold underline">Languages</h2>
                {languages.map((level) => (
                  <React.Fragment key={level.level}>
                    <h3 className="font-semibold">{level.level}</h3>
                    <ul className="grid grid-cols-2 space-y-1">
                      {level.names.map((language) => (
                        <li key={language} className="pr-2 pl-2 text-xs">
                          {language}
                        </li>
                      ))}
                    </ul>
                  </React.Fragment>
                ))}
              </Section>
              <Section>
                <h2 className="text-xl font-bold underline">
                  Frameworks & Tools
                </h2>
                <ul className="grid grid-cols-2 space-y-1 pb-4">
                  {tools.map((skill) => {
                      return (
                        <li key={skill} className="-mr-8 pl-2 text-xs">
                          {skill}
                        </li>
                      );
                    })}
                </ul>
              </Section>
              <Section>
                <h2 className="text-xl font-bold underline">
                  Hobbies & Interests
                </h2>
                <ul className="space-y-1 pl-2">
                  {hobbies.map(
                      (hobby) => {
                        return (
                          <li key={hobby} className="text-xs">
                            {hobby}
                          </li>
                        );
                      },
                    )}
                </ul>
              </Section>
            </div>
          </div>
        </Section>
        <CommandMenu
          links={[
            {
              url: "https://vincevella.com",
              title: "Personal Website",
            },
            ...contactMethods
              .filter((method) => method.type === "social")
              .map((method) => ({
                url: method.url,
                title: method.title,
              })),
          ]}
        />
      </main>
    </Layout>
  );
}
