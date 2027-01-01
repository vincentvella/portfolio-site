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

const COLORS = ["bg-primary", "bg-accent", "bg-secondary", "bg-brand-violet"];

/** Each company is as wide as the time spent there. */
export const ProfessionalTLDR: React.FC = async () => {
  const companies = await getCompanies();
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
      <ol className="neo-border neo-shadow-lg flex flex-col overflow-hidden rounded-md text-zinc-950 md:flex-row-reverse">
        {companies.map(({ name, jobs }, i) => {
          const { end } = jobs[0];
          const { color, logo, start } = jobs.at(-1)!;
          return (
            <li
              key={name}
              style={{ flexGrow: monthsBetween(start, end) }}
              className={`border-foreground flex basis-0 flex-col gap-4 p-4 max-md:not-first:border-t-2 md:min-w-52 md:not-last:border-l-2 ${COLORS[i % COLORS.length]}`}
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
              <ul className="grow text-sm font-semibold">
                {jobs.map(({ title }) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
              <p className="text-sm tabular-nums">
                {formatDate(start)} to {end ? formatDate(end) : "now"}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
