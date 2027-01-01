"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/classname";

export type PadKey = {
  letter: string;
  label: string;
  href: string;
  /** Takes the width of two keys. */
  wide?: boolean;
  color: string;
};

const STORAGE_KEY = "keypad";

/** The home page's links as a macro pad. Typing a key's letter presses it, unless the switch is off. */
export function Keypad({ keys }: { keys: PadKey[] }) {
  const pad = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(true);
  const [down, setDown] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLive(window.localStorage.getItem(STORAGE_KEY) !== "off");
  }, []);

  useEffect(() => {
    if (!live) return;
    const typing = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select"));
    const find = (event: KeyboardEvent) =>
      event.metaKey || event.ctrlKey || event.altKey || typing(event.target)
        ? undefined
        : keys.find(({ letter }) => letter === event.key.toUpperCase());
    // Only a letter that went down on its own counts, or letting go of Cmd before C would press C.
    let pressed: string | null = null;
    const onDown = (event: KeyboardEvent) => {
      const key = find(event);
      if (!key || event.repeat) return;
      pressed = key.letter;
      setDown(key.letter);
    };
    const onUp = (event: KeyboardEvent) => {
      const key = find(event);
      const wasPressed = key && key.letter === pressed;
      pressed = null;
      setDown(null);
      if (wasPressed)
        pad.current
          ?.querySelector<HTMLElement>(`[data-key="${key.letter}"]`)
          ?.click();
    };
    const onBlur = () => {
      pressed = null;
      setDown(null);
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [keys, live]);

  const toggle = () => {
    window.localStorage.setItem(STORAGE_KEY, live ? "off" : "on");
    setLive(!live);
  };

  return (
    <div
      ref={pad}
      data-sketch-label="keypad"
      data-sketch-label-dir="below"
      className="neo-border neo-shadow-lg bg-brand-violet w-full rounded-xl p-4 text-zinc-950 sm:p-5"
    >
      <div className="mb-4 hidden items-center justify-between gap-4 [@media(hover:hover)]:flex">
        <p className="text-sm font-semibold">
          {live ? "Press a key. Yours work too" : "Click a key"}
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={live}
          aria-label="Keyboard shortcuts"
          onClick={toggle}
          className="neo-border relative h-7 w-12 rounded-md bg-zinc-950 outline-offset-2 focus-visible:outline-2 focus-visible:outline-zinc-950"
        >
          <span
            aria-hidden
            className={cn(
              "absolute inset-y-0.5 left-0.5 w-5 rounded-sm transition-transform duration-150 ease-out",
              live ? "bg-primary translate-x-[18px]" : "bg-zinc-400",
            )}
          />
        </button>
      </div>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-4 pb-2 sm:gap-x-3">
        {keys.map(({ letter, label, href, wide, color }) => {
          const Key = href.startsWith("/") ? Link : "a";
          return (
            <li key={letter} className={wide ? "col-span-2" : undefined}>
              <Key
                href={href}
                data-key={letter}
                data-down={down === letter || undefined}
                className={cn(
                  "keycap flex h-[72px] flex-col justify-between rounded-lg p-2 sm:h-20 sm:p-2.5",
                  color,
                )}
              >
                <span
                  aria-hidden
                  className="font-display text-xl leading-none font-bold sm:text-2xl"
                >
                  {letter}
                </span>
                <span className="truncate text-xs leading-none font-semibold sm:text-sm">
                  {label}
                </span>
              </Key>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
