// Projects and jobs, kept in the board repo's showcase/ and shared with vellapps.com.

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
    portfolio?: {
      /** This site's own address for it, if it isn't the shared slug. */
      slug?: string;
      date: string;
      color: AccentColor;
      description: string;
      details: string[];
      bullets: string[];
    };
  }[];
  jobs: Job[];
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

/** Oldest first. */
export async function getProjects() {
  const { projects } = await getShowcase();
  return projects
    .flatMap(({ portfolio, slug, title, image, stack }) =>
      portfolio ? [{ slug, title, image, stack, ...portfolio }] : [],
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
