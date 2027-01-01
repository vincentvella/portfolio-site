import { Badge } from "./Badge";

export function StackList({ tags }: { tags: string[] }) {
  return (
    <section
      aria-labelledby="stack"
      className="mt-16"
      data-sketch-label="tech list"
      data-sketch-label-dir="below"
    >
      <h2 id="stack" className="mb-5 text-3xl font-bold">
        What I build with
      </h2>
      <ul className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag}>
            <Badge look="neo" variant="outline" className="px-2.5 py-1 text-sm">
              {tag}
            </Badge>
          </li>
        ))}
      </ul>
    </section>
  );
}
