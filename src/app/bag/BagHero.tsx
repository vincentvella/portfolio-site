import { findLogo } from "@/lib/logos";
import type { Bag, BagItem } from "@/lib/showcase";
import { ItemTile } from "./ItemTile";

// Where things stick out of the bag, back row first.
const SPOTS = [
  "left-[20%] top-3 -rotate-12",
  "left-[42%] top-0 rotate-3",
  "left-[64%] top-3 rotate-12",
  "left-[9%] top-16 -rotate-6",
  "left-[31%] top-14 rotate-6",
  "left-[53%] top-16 -rotate-3",
  "left-[74%] top-[4.5rem] rotate-6",
];

/** One thing with a logo from each pouch, and no logo twice. */
function pickSticksOut({ categories }: Bag) {
  const seen = new Set<string>();
  const picked: BagItem[] = [];
  for (const { items } of categories) {
    const item = items.find((item) => {
      const logo = findLogo(item);
      return logo && !seen.has(logo.path);
    });
    if (!item) continue;
    seen.add(findLogo(item)!.path);
    picked.push(item);
  }
  return picked.slice(0, SPOTS.length);
}

export function BagHero({ bag }: { bag: Bag }) {
  return (
    <div className="mt-8 mb-14 grid items-center gap-x-14 gap-y-10 md:mt-12 md:grid-cols-[1.25fr_1fr]">
      <div>
        <h1 className="text-5xl leading-[0.95] font-bold text-balance md:text-7xl">
          What&apos;s in my bag
          <span className="sr-only"> in {bag.year}</span>
        </h1>
        {bag.tagline && (
          <p className="mt-5 text-xl font-semibold">{bag.tagline}</p>
        )}
        {bag.intro && (
          <p className="text-muted-foreground mt-3 max-w-prose text-lg leading-relaxed">
            {bag.intro}
          </p>
        )}
      </div>
      <div
        aria-hidden
        className="relative mx-auto w-full max-w-88 pt-34"
        data-sketch-label="the bag"
        data-sketch-label-dir="below"
      >
        {pickSticksOut(bag).map((item, i) => (
          <ItemTile
            key={item.name}
            item={item}
            fill="bg-primary"
            className={`absolute size-18 rounded-xl ${SPOTS[i]}`}
          />
        ))}
        <div className="neo-border neo-shadow-lg bg-secondary relative rounded-t-2xl rounded-b-[3rem] px-6 pt-7 pb-7">
          <div className="zipper text-zinc-950 absolute inset-x-0 top-2" />
          <span className="neo-border bg-brand-violet absolute top-16 -left-3 h-24 w-3 rounded-l-md" />
          <span className="neo-border bg-brand-violet absolute top-16 -right-3 h-24 w-3 rounded-r-md" />
          <div className="neo-border bg-primary mx-auto h-5 w-24 rounded-full" />
          <div className="neo-border bg-accent relative mt-5 rounded-t-xl rounded-b-[2rem] px-4 pt-9 pb-7 text-center text-zinc-950">
            <div className="zipper absolute inset-x-0 top-2.5" />
            <span className="neo-border bg-primary absolute top-1 right-8 h-9 w-4 rotate-6 rounded-sm" />
            <p className="font-display text-6xl leading-none font-bold">
              {bag.year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
