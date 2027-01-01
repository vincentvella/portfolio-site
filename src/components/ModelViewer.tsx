"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
  /** Shown until the model has loaded, or instead of it if it can't. */
  poster?: string;
  src: string;
  title: string;
};

/** A 3D model (.glb) to turn and take apart. three.js is only fetched once it's near the screen. */
export function ModelViewer({ className = "", poster, src, title }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const spread = useRef<(amount: number) => void>(() => {});
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [parts, setParts] = useState(0);
  const [picked, setPicked] = useState("");

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let gone = false;
    let stop = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("@/lib/model")
          .then(({ show }) => show(element, src, setPicked))
          .then((view) => {
            if (gone) return view.stop();
            stop = view.stop;
            spread.current = view.spread;
            setParts(view.parts);
            setState("ready");
          })
          .catch(() => !gone && setState("failed"));
      },
      { rootMargin: "300px" },
    );
    observer.observe(element);
    return () => {
      gone = true;
      observer.disconnect();
      stop();
    };
  }, [src]);

  return (
    <div className={`flex flex-col ${className}`} data-model={state}>
      <div
        ref={frame}
        role="group"
        tabIndex={state === "ready" ? 0 : undefined}
        aria-label={`3D model of ${title}. Drag it, or use the arrow keys, to turn it.`}
        className="relative min-h-0 flex-1 cursor-grab rounded-md focus-visible:outline-3 focus-visible:outline-zinc-950 active:cursor-grabbing"
      >
        {state !== "ready" && poster && (
          <Image
            src={poster}
            alt={`3D model of ${title}`}
            className="pointer-events-none object-contain"
            sizes="(min-width: 1024px) 900px, 100vw"
            fill
          />
        )}
      </div>
      <div className="flex h-20 flex-col justify-center px-3 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:gap-4 font-semibold text-zinc-950">
        <p aria-hidden={state === "ready"} className="truncate">
          {state === "failed"
            ? "The 3D view can't run in this browser."
            : state === "loading"
              ? "Loading the 3D model"
              : picked || "Drag to turn it"}
        </p>
        {state === "ready" && parts > 1 && (
          <label className="flex shrink-0 items-center gap-3">
            Take it apart
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              defaultValue="0"
              className="h-8 w-24 accent-zinc-950 sm:w-32"
              onChange={(event) => spread.current(Number(event.target.value))}
            />
          </label>
        )}
      </div>
    </div>
  );
}
