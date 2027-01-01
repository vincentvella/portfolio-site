import Image from "next/image";
import { getCareerYears, getCompanies } from "@/lib/showcase";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(date: string) {
  const [m, y] = date.split("/").map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

function monthsBetween(start: string, end?: string) {
  const count = (date: string) => {
    const [month, year] = date.split("/").map(Number);
    return year * 12 + month;
  };
  const now = new Date();
  return (
    count(end ?? `${now.getMonth() + 1}/${now.getFullYear()}`) - count(start)
  );
}

function formatMonths(months: number) {
  const part = (count: number, unit: string) =>
    count ? `${count} ${unit}${count === 1 ? "" : "s"}` : "";
  return [part(Math.floor(months / 12), "year"), part(months % 12, "month")]
    .filter(Boolean)
    .join(", ");
}

const COLORS = ["bg-primary", "bg-accent", "bg-secondary", "bg-brand-violet"];

/** A bar drawn to scale shows the time at each company; the cards under it all get the same room. */
export const ProfessionalTLDR: React.FC = async () => {
  const companies = (await getCompanies()).map(({ name, jobs }, i) => {
    const { end } = jobs[0];
    const { color, logo, start } = jobs.at(-1)!;
    const months = monthsBetween(start, end);
    const fill = COLORS[i % COLORS.length];
    return { color, end, fill, jobs, logo, months, name, start };
  });
  const careerYears = await getCareerYears();
  const totalRoles = companies.reduce((sum, { jobs }) => sum + jobs.length, 0);

  return (
    <section
      aria-labelledby="track-record"
      className="mt-16"
      data-sketch-label="professional summary"
      data-sketch-label-dir="below"
    >
      <h2 id="track-record" className="text-3xl font-bold">
        Track record
      </h2>
      <p className="text-muted-foreground mt-2 mb-5 text-lg">
        {careerYears}+ years, {companies.length} companies, {totalRoles} roles
      </p>
      <div aria-hidden className="mb-5">
        <div className="neo-border flex h-7 flex-row-reverse overflow-hidden rounded-md">
          {companies.map(({ fill, months, name }) => (
            <span
              key={name}
              style={{ flexGrow: months }}
              className={`border-foreground basis-0 not-last:border-l-2 ${fill}`}
            />
          ))}
        </div>
        <div className="text-muted-foreground mt-1.5 flex justify-between text-sm font-medium tabular-nums">
          <span>{companies.at(-1)?.start.split("/")[1]}</span>
          <span>{companies[0]?.end?.split("/")[1] ?? "Now"}</span>
        </div>
      </div>
      <ol className="flex flex-col gap-5 text-zinc-950 md:flex-row-reverse md:flex-wrap">
        {companies.map(
          ({ color, end, fill, jobs, logo, months, name, start }) => (
            <li
              key={name}
              className={`neo-border neo-shadow flex flex-1 flex-col gap-4 rounded-md p-4 md:min-w-60 ${fill}`}
            >
              <div className="flex items-center gap-3">
                <div
                  data-company-logo
                  className="neo-border relative size-12 shrink-0 rounded-md"
                  style={{ backgroundColor: color }}
                >
                  <Image
                    className="p-1"
                    src={logo}
                    alt=""
                    style={{ objectFit: "contain" }}
                    sizes="48px"
                    fill
                  />
                </div>
                <h3 className="text-xl leading-tight font-bold">{name}</h3>
              </div>
              <ul className="grow font-semibold">
                {jobs.map(({ title }) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
              <div className="text-sm tabular-nums">
                <p className="font-semibold">{formatMonths(months)}</p>
                <p>
                  {formatDate(start)} to {end ? formatDate(end) : "now"}
                </p>
              </div>
            </li>
          ),
        )}
      </ol>
    </section>
  );
};
