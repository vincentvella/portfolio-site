import * as simpleIcons from "simple-icons";
import type { BagItem } from "./showcase";

export type Logo = { hex: string; path: string };

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

const LOGOS = new Map(
  Object.values(simpleIcons).map(({ hex, path, title }) => [
    plain(title),
    { hex, path },
  ]),
);

LOGOS.set("postgres", LOGOS.get("postgresql")!);

// Brands that share a name with something else in the bag.
const NOT_THESE = new Set(["helium"]);

/** Finds an item's logo by its name ("Tailwind CSS v4", then "Tailwind CSS"), then by its site's. */
export function findLogo({ href, name }: BagItem): Logo | undefined {
  const words = name.split(/[\s,]+/);
  const guesses = words.map((_, i) =>
    plain(words.slice(0, words.length - i).join("")),
  );
  if (href) guesses.push(plain(new URL(href).hostname.split(".").at(-2) ?? ""));
  const found = guesses.find(
    (guess) => LOGOS.has(guess) && !NOT_THESE.has(guess),
  );
  return found ? LOGOS.get(found) : undefined;
}

/** The names whose logos are known, each logo once. */
export function withLogos(names: string[]) {
  const seen = new Set<string>();
  return names.filter((name) => {
    const path = findLogo({ name })?.path;
    if (!path || seen.has(path)) return false;
    seen.add(path);
    return true;
  });
}
