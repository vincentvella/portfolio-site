import Layout from "../components/Layout";
import Image from "next/image";
import { Button } from "@/components/Button";
import { ContactMethodIcon } from "@/components/ContactMethodIcon";
import { CurrentlyStamp } from "@/components/CurrentlyStamp";
import { ProfessionalTLDR } from "@/components/ProfessionalTLDR";
import { Printing } from "@/components/Printing";
import { PressCoverage } from "@/components/PressCoverage";
import { StackList } from "@/components/StackList";
import { getProfile, getProjects } from "@/lib/showcase";

function addEmailLink(description: string, email: string | undefined) {
  const [preface, ending] = description.split("[email]");
  return (
    <p className="text-lg leading-relaxed font-medium">
      {preface}
      <a
        className="hover:decoration-primary underline decoration-2 underline-offset-4"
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
  const stackTags = Array.from(
    new Set(projects.flatMap((p) => (p.model ? [] : p.stack))),
  );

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
        <div className="w-full max-w-(--breakpoint-lg) px-4 pb-16">
          <div className="mt-8 grid items-center gap-x-14 gap-y-10 md:mt-12 md:grid-cols-[1fr_1.25fr]">
            <div
              className="neo-border neo-shadow-lg bg-brand-violet relative w-full max-w-72 rotate-[-2deg] rounded-md p-3 md:max-w-none md:p-4"
              data-sketch-label="hero photo"
              data-sketch-label-dir="below"
            >
              <span
                aria-hidden
                className="tape-rip-2 bg-primary absolute -top-4 left-1/2 z-10 h-8 w-32 -translate-x-1/2 rotate-[-4deg]"
              />
              <Image
                className="neo-border h-auto w-full rounded-sm"
                src="/images/avatar-illustration.jpeg"
                alt="Vince Vella, illustrated portrait"
                width={898}
                height={898}
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 264px"
                priority
              />
            </div>
            <div>
              <h1
                className="mb-5 text-6xl leading-[0.9] font-bold md:text-[5.25rem]"
                data-sketch-label="name (h1)"
                data-sketch-label-dir="below"
              >
                Vincent Vella
              </h1>
              <p
                className="text-muted-foreground mb-4 max-w-md leading-snug font-medium"
                data-sketch-label="roles"
              >
                Lead software engineer, mobile app developer, indie maker,
                coffee tinkerer, terminal hacker
              </p>
              {addEmailLink(intro, email)}
              <div
                className="mt-6 flex flex-wrap gap-2"
                data-sketch-label="contact methods"
              >
                {contactMethods.map(({ title, url }) => (
                  <Button
                    key={title}
                    aria-label={title}
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a href={url}>
                      <ContactMethodIcon
                        size={18}
                        method={title.toLowerCase()}
                      />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
          {currently ? (
            <div className="mt-12" data-sketch-label="status sticker">
              <CurrentlyStamp text={currently} />
            </div>
          ) : null}
          <ProfessionalTLDR />
          <Printing prints={projects.filter(({ model }) => model).reverse()} />
          {stackTags.length > 0 ? <StackList tags={stackTags} /> : null}
          <PressCoverage />
        </div>
      </main>
    </Layout>
  );
}
