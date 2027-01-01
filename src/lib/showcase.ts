// Everything the site says about Vince, edited in the board's Showcase tab. Projects and jobs are shared with vellapps.com.

/** Set SHOWCASE_URL to try the site against another copy of the list. */
const SHOWCASE_URL =
  process.env.SHOWCASE_URL ?? "https://inbox.vellapps.com/showcase";

export type AccentColor = "primary" | "accent" | "secondary" | "brand-violet";

type Published = {
  projects: {
    slug: string;
    title: string;
    image?: { src: string; width: number; height: number };
    stack: string[];
    /** Left out for work this site doesn't show. */
    link?: string;
    /** A 3D model (.glb). Work with one is a 3D print. */
    model?: string;
    portfolio?: {
      /** This site's own address for it, if it isn't the shared slug. */
      slug?: string;
      date: string;
      color: AccentColor;
      description: string;
      details: string[];
      /** Empty for work the resume leaves out. */
      bullets: string[];
    };
  }[];
  jobs: Job[];
  /** Newest first, like jobs and press. */
  bags: (Omit<Bag, "year"> & { year: string })[];
  press: {
    id: string;
    title: string;
    description: string;
    url: string;
    image: string;
    /** Like 2018-05-07. */
    date: string;
  }[];
  profile: {
    contacts: ContactMethod[];
    /** The sticker on the home page. */
    currently: string;
    education: { title: string; location: string; degree: string }[];
    hobbies: string[];
    /** The home page intro. [email] becomes a link. */
    intro: string;
    languages: { level: string; names: string[] }[];
    skills: string[];
    /** The top of the resume. {years} is filled in from the jobs. */
    summary: string;
    tools: string[];
  };
};

export type ContactMethod = {
  title: string;
  type: "contact" | "social";
  url: string;
};

export type BagItem = { name: string; note?: string; href?: string };

export type Bag = {
  year: number;
  tagline: string;
  intro: string;
  categories: {
    title: string;
    items: BagItem[];
  }[];
};

export type Job = {
  title: string;
  company: string;
  website: string;
  logo: string;
  color: string;
  location: string;
  remote?: boolean;
  /** Month and year, like 07/2024. */
  start: string;
  /** Left out for the current job. */
  end?: string;
  bullets: string[];
};

/**
 * Pages that use this refresh themselves at most once a minute. Throws if the
 * board doesn't answer, so a page keeps its last good copy.
 */
async function getShowcase(): Promise<Published> {
  const response = await fetch(SHOWCASE_URL, { next: { revalidate: 60 } });
  if (!response.ok) {
    throw new Error(`Showcase answered ${response.status}`);
  }
  return response.json();
}

export async function getProfile() {
  return (await getShowcase()).profile;
}

export async function getPress() {
  return (await getShowcase()).press;
}

/** /bag shows the first one, and the rest are its archive. */
export async function getBags(): Promise<Bag[]> {
  const { bags } = await getShowcase();
  return bags.map((bag) => ({ ...bag, year: Number(bag.year) }));
}

/** Oldest first. */
export async function getProjects() {
  const { projects } = await getShowcase();
  return projects
    .flatMap(({ portfolio, slug, title, image, link, model, stack }) =>
      portfolio ? [{ slug, title, image, link, model, stack, ...portfolio }] : [],
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getProject(slug: string) {
  return (await getProjects()).find((project) => project.slug === slug);
}

/** Newest first, with jobs in a row at one company kept together. */
export async function getCompanies() {
  const { jobs } = await getShowcase();
  const companies: { name: string; jobs: Job[] }[] = [];
  for (const job of jobs) {
    const last = companies.at(-1);
    if (last?.name === job.company) last.jobs.push(job);
    else companies.push({ name: job.company, jobs: [job] });
  }
  return companies;
}

/** Whole years since the first job started. */
export async function getCareerYears() {
  const { jobs } = await getShowcase();
  const [month, year] = jobs.at(-1)!.start.split("/").map(Number);
  const ms = Date.now() - new Date(year, month - 1, 1).getTime();
  return Math.floor(ms / (1000 * 60 * 60 * 24 * 365.25));
}
