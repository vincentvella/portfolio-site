import Layout from "../components/Layout";
import Image from "next/image";
import { Button } from "@/components/Button";
import { ContactMethodIcon } from "@/components/ContactMethodIcon";
import { CurrentlyStamp } from "@/components/CurrentlyStamp";
import { ProfessionalTLDR } from "@/components/ProfessionalTLDR";
import { PressCoverage } from "@/components/PressCoverage";
import { RoleCycler } from "@/components/RoleCycler";
import { StackMarquee } from "@/components/StackMarquee";
import { getProfile, getProjects } from "@/lib/showcase";

const ROLES = [
  "Lead Software Engineer",
  "Mobile App Developer",
  "Indie Maker",
  "Coffee Tinkerer",
  "Terminal Hacker",
];

function addEmailLink(description: string, email: string | undefined) {
  const [preface, ending] = description.split("[email]");
  return (
    <p className="text-lg font-medium leading-relaxed">
      {preface}
      <a
        className="underline decoration-2 underline-offset-4 hover:decoration-primary"
        href={email}
      >
        email
      </a>
      {ending}
    </p>
  );
}

export default async function Index() {
  const [projects, { contacts: contactMethods, currently, intro }] =
    await Promise.all([getProjects(), getProfile()]);
  const email = contactMethods.find(({ title }) => title === "Email")?.url;
  const sameAs = [
    ...contactMethods.filter((m) => m.type === "social").map((m) => m.url),
    "https://vincentvella.me",
  ];
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://vincevella.com/#vince",
    name: "Vincent Vella",
    alternateName: "Vince Vella",
    givenName: "Vincent",
    familyName: "Vella",
    jobTitle: "Lead Software Engineer",
    url: "https://vincevella.com",
    image: "https://vincevella.com/images/avatar-illustration.jpeg",
    email: email?.replace(/^mailto:/, ""),
    knowsLanguage: "en-US",
    sameAs,
  };
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://vincevella.com",
    name: "Vincent Vella",
    alternateName: "Vince Vella",
    description:
      "Personal site, blog, and CV for Vincent Vella — software engineer.",
    inLanguage: "en-US",
    author: { "@id": "https://vincevella.com/#vince" },
  };
  const stackTags = Array.from(new Set(projects.flatMap((p) => p.stack)));

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
      <main id="main" className="flex min-h-screen flex-col items-center">
        <div className="max-w-(--breakpoint-md) w-full px-4">
          <div className="mt-12 flex w-full flex-col">
            <div
              className="relative mb-6 inline-block w-fit"
              data-sketch-label="hero photo"
            >
              <div className="bg-accent neo-border avatar-shadow absolute inset-0 rounded-full" />
              <Image
                className="neo-border bg-card relative rounded-full"
                src="/images/avatar-illustration.jpeg"
                alt="Vince Vella, illustrated portrait"
                width={120}
                height={120}
                priority
              />
            </div>
            <h1
              className="font-display mb-2 text-5xl font-bold tracking-tight md:text-6xl"
              data-sketch-label="name (h1)"
            >
              Vincent Vella
            </h1>
            <div data-sketch-label="rotating roles">
              <RoleCycler
                roles={ROLES}
                className="text-muted-foreground mb-4"
              />
            </div>
            <section className="mb-6">
              {addEmailLink(intro, email)}
            </section>
            <div
              className="flex flex-wrap gap-2 pt-1 text-sm"
              data-sketch-label="contact methods"
            >
              {contactMethods.map((method) => (
                <Button
                  aria-label={method.title.toLowerCase()}
                  key={method.title.toLowerCase()}
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={method.url}>
                    <ContactMethodIcon
                      size={18}
                      method={method.title.toLowerCase()}
                    />
                  </a>
                </Button>
              ))}
            </div>
            {currently ? (
              <div className="mt-8" data-sketch-label="status sticker">
                <CurrentlyStamp text={currently} />
              </div>
            ) : null}
          </div>
          <ProfessionalTLDR />
          <PressCoverage />
        </div>
        {stackTags.length > 0 ? (
          <div
            className="mt-12 w-full"
            data-sketch-label="tech marquee"
            data-sketch-label-dir="below"
          >
            <StackMarquee tags={stackTags} />
          </div>
        ) : null}
      </main>
    </Layout>
  );
}
