import { Keyboard, Laptop, type LucideIcon, Monitor } from "lucide-react";
import { cn } from "@/lib/classname";
import { findLogo } from "@/lib/logos";
import type { BagItem } from "@/lib/showcase";

const HARDWARE: [RegExp, LucideIcon][] = [
  [/keyboard/i, Keyboard],
  [/macbook|laptop/i, Laptop],
  [/screen|monitor|display/i, Monitor],
];

function isLight(hex: string) {
  const [red, green, blue] = [0, 2, 4].map((i) =>
    parseInt(hex.slice(i, i + 2), 16),
  );
  return (red * 299 + green * 587 + blue * 114) / 1000 > 150;
}

type Props = { className?: string; fill: string; item: BagItem };

/** An item's logo on its brand's color, or its first letter on the given one. */
export function LogoTile({ className, fill, item }: Props) {
  const logo = findLogo(item);
  const Icon = HARDWARE.find(([words]) => words.test(item.name))?.[1];
  return (
    <span
      aria-hidden
      data-logo-tile
      style={logo && { backgroundColor: `#${logo.hex}` }}
      className={cn(
        "neo-border grid size-11 shrink-0 place-items-center rounded-lg",
        logo && !isLight(logo.hex) ? "text-white" : "text-zinc-950",
        !logo && fill,
        className,
      )}
    >
      {logo ? (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-[54%]">
          <path d={logo.path} />
        </svg>
      ) : Icon ? (
        <Icon className="size-[58%]" />
      ) : (
        <span className="font-display text-xl leading-none font-bold">
          {item.name[0].toUpperCase()}
        </span>
      )}
    </span>
  );
}
