import Image from "next/image";
import Card from "./Card";
import { getCareerYears, getCompanies } from "@/lib/showcase";
import { Fragment } from "react";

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

function formatDate(date?: string) {
  if (!date) return "Present";
  const [m, y] = date.split("/").map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

export const ProfessionalTLDR: React.FC = async ({}) => {
  const companies = await getCompanies();
  const careerYears = await getCareerYears();
  const totalRoles = companies.reduce((sum, { jobs }) => sum + jobs.length, 0);

  return (
    <Card
      variant="neo"
      className="mt-12 p-6"
      data-sketch-label="professional summary"
      data-sketch-label-dir="below"
    >
      <Card.Header>
        <div className="mb-4 flex items-center gap-2">
          <span className="bg-accent neo-border inline-flex h-9 w-9 items-center justify-center rounded-md text-lg">
            💼
          </span>
          <h2 className="font-display text-2xl leading-none font-bold tracking-tight">
            Track Record
          </h2>
        </div>
      </Card.Header>
      <Card.Content>
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="neo-border bg-primary text-primary-foreground rounded-md px-3 py-3 text-center">
            <div className="font-display text-3xl font-black leading-none tracking-tight md:text-4xl">
              {careerYears}+
            </div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest md:text-xs">
              Years
            </div>
          </div>
          <div className="neo-border bg-secondary text-secondary-foreground rounded-md px-3 py-3 text-center">
            <div className="font-display text-3xl font-black leading-none tracking-tight md:text-4xl">
              {companies.length}
            </div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest md:text-xs">
              Companies
            </div>
          </div>
          <div className="neo-border bg-brand-violet rounded-md px-3 py-3 text-center text-zinc-950">
            <div className="font-display text-3xl font-black leading-none tracking-tight md:text-4xl">
              {totalRoles}
            </div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest md:text-xs">
              Roles
            </div>
          </div>
        </div>

        <ol className="border-foreground relative ml-3 border-l-4 pl-6">
          {companies.map(({ name, jobs }, i) => {
            const [{ end }] = jobs;
            const { color, logo, start } = jobs.at(-1)!;
            return (
              <Fragment key={name}>
                <li
                  className={`relative ${i !== 0 ? "mt-6" : ""}`}
                >
                  <span
                    aria-hidden
                    className="neo-border absolute -left-[2.1rem] top-1.5 h-4 w-4 rounded-sm"
                    style={{ backgroundColor: color }}
                  />
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-row gap-3">
                      <div
                        data-company-logo
                        className="neo-border relative h-14 w-14 min-w-14 rounded-md"
                        style={{ backgroundColor: color }}
                      >
                        <Image
                          className="p-1"
                          src={logo}
                          alt={`${name} Logo`}
                          style={{ objectFit: "contain" }}
                          sizes="3.3vw"
                          fill
                          priority
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-xl font-bold tracking-tight">
                            {name}
                          </h3>
                          {!end ? (
                            <span className="neo-border bg-primary text-primary-foreground rounded-sm px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                              Current
                            </span>
                          ) : null}
                        </div>
                        <p className="text-muted-foreground mt-0.5 text-sm font-mono tabular-nums md:hidden">
                          {formatDate(end)} ← {formatDate(start)}
                        </p>
                        <p className="mt-1 whitespace-break-spaces text-sm">
                          {jobs
                            .map(({ title }) => title)
                            .reverse()
                            .join(" → ")}
                        </p>
                      </div>
                    </div>
                    <div className="text-muted-foreground hidden text-right font-mono text-xs tabular-nums md:block">
                      {formatDate(end)}
                      <br />
                      ↑<br />
                      {formatDate(start)}
                    </div>
                  </div>
                </li>
              </Fragment>
            );
          })}
        </ol>
      </Card.Content>
    </Card>
  );
};
