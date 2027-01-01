import { cn } from "@/lib/classname";

type CurrentlyStampProps = {
  text: string;
  className?: string;
};

export function CurrentlyStamp({ text, className }: CurrentlyStampProps) {
  return (
    <div
      role="note"
      aria-label="What I'm currently working on"
      className={cn(
        "neo-border neo-shadow bg-secondary text-secondary-foreground inline-flex max-w-full -rotate-1 items-start gap-3 rounded-md px-4 py-3",
        className,
      )}
    >
      <span className="font-display shrink-0 text-base leading-snug font-bold">
        Now
      </span>
      <p className="leading-snug font-medium">{text}</p>
    </div>
  );
}
