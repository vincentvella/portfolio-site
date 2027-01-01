import type { AccentColor, getProjects } from "@/lib/showcase";

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

export const ACCENT_BG: Record<AccentColor, string> = {
  primary: "bg-primary",
  accent: "bg-accent",
  secondary: "bg-secondary",
  "brand-violet": "bg-brand-violet",
};

// Never the color of the project's own backdrop, which it overlaps.
export const TAPE_BG: Record<AccentColor, string> = {
  primary: "bg-brand-violet",
  accent: "bg-secondary",
  secondary: "bg-primary",
  "brand-violet": "bg-accent",
};

export const isWide = ({ image }: Project) =>
  Boolean(image && image.width >= image.height);

export const newestFirst = (a: Project, b: Project) =>
  b.date.localeCompare(a.date);
