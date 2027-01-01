import Layout from "../components/Layout";
import Image from "next/image";
import { CurrentlyStamp } from "@/components/CurrentlyStamp";
import { ProfessionalTLDR } from "@/components/ProfessionalTLDR";
import { PressCoverage } from "@/components/PressCoverage";
import { Keypad, type PadKey } from "@/components/Keypad";
import { StackList } from "@/components/StackList";
import { getProfile, getProjects } from "@/lib/showcase";

const PAGES: PadKey[] = [
  { letter: "P", label: "Projects", href: "/projects", wide: true, color: "bg-primary" },
  { letter: "B", label: "Bag", href: "/bag", color: "bg-primary" },
  { letter: "R", label: "Resume", href: "/resume", color: "bg-primary" },
];

// The kinds of contact the board offers, in the order they fill the pad.
const CONTACT_KEYS: Record<string, Omit<PadKey, "href">> = {
  Email: { letter: "E", label: "Email", color: "bg-secondary" },
  Phone: { letter: "C", label: "Call", color: "bg-white" },
  Github: { letter: "G", label: "GitHub", color: "bg-white" },
  X: { letter: "X", label: "X", color: "bg-white" },
  Linkedin: { letter: "L", label: "LinkedIn", wide: true, color: "bg-white" },
  Vellapps: { letter: "V", label: "Vellapps", wide: true, color: "bg-accent" },
};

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
  const keys = [
    ...PAGES,
    ...contactMethods.flatMap(({ title, url }) =>
      CONTACT_KEYS[title] ? [{ ...CONTACT_KEYS[title], href: url }] : [],
    ),
  ];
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
        <div className="max-w-(--breakpoint-lg) w-full px-4 pb-16">
          <div className="mt-6 grid items-center gap-x-12 gap-y-10 md:mt-12 md:grid-cols-[1.15fr_1fr]">
            <div>
              <div className="flex items-center gap-4">
                <Image
                  className="neo-border neo-shadow bg-accent rounded-md"
                  src="/images/avatar-illustration.jpeg"
                  alt="Vince Vella, illustrated portrait"
                  width={88}
                  height={88}
                  priority
                  data-sketch-label="hero photo"
                />
                <p
                  className="text-muted-foreground max-w-60 leading-snug font-medium"
                  data-sketch-label="roles"
                >
                  Lead software engineer, mobile app developer, indie maker,
                  coffee tinkerer, terminal hacker
                </p>
              </div>
              <h1
                className="mt-6 mb-5 text-6xl leading-[0.9] font-bold md:text-[5.25rem]"
                data-sketch-label="name (h1)"
                data-sketch-label-dir="below"
              >
                Vincent Vella
              </h1>
              {addEmailLink(intro, email)}
            </div>
            <Keypad keys={keys} />
          </div>
          {currently ? (
            <div className="mt-12" data-sketch-label="status sticker">
              <CurrentlyStamp text={currently} />
            </div>
          ) : null}
          <ProfessionalTLDR />
          {stackTags.length > 0 ? <StackList tags={stackTags} /> : null}
          <PressCoverage />
        </div>
      </main>
    </Layout>
  );
}
