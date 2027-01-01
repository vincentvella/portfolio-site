import { cn } from "@/lib/classname";

/** A row of teeth across its container, with the slider and its pull tab near the right end. */
export function Zipper({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("zipper absolute inset-x-0 text-zinc-950", className)}
    >
      <svg
        viewBox="0 0 20 40"
        className="absolute -top-1 right-7 h-10 w-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path
          fill="#d4d4d8"
          fillRule="evenodd"
          d="M7 13h6l2 20a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM8.5 27v4h3v-4z"
        />
        <path fill="#f4f4f5" d="M3 1h14l-2 13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
        <path fill="none" d="M10 5v6" />
      </svg>
    </div>
  );
}
