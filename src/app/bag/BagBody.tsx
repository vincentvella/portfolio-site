import type { Bag } from "@/lib/showcase";
import { ItemTile } from "./ItemTile";

const FILLS = ["bg-primary", "bg-accent", "bg-secondary", "bg-brand-violet"];

/** Text between backticks, as in `@theme`, is code. */
function withCode(text: string) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="text-foreground text-[0.9em]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

export function BagBody({ bag }: { bag: Bag }) {
  return (
    <div className="gap-8 md:columns-2">
      {bag.categories.map(({ items, title }, index) => {
        const fill = FILLS[index % FILLS.length];
        return (
          <section
            key={title}
            className="neo-border neo-shadow bg-card mb-9 break-inside-avoid rounded-t-xl rounded-b-[2rem]"
          >
            <header
              className={`border-foreground relative rounded-t-[10px] border-b-2 px-5 pt-4 pb-7 text-zinc-950 ${fill}`}
            >
              <h2 className="text-2xl font-bold">{title}</h2>
              <div aria-hidden className="zipper absolute inset-x-0 bottom-1.5" />
              <span
                aria-hidden
                className={`neo-border absolute right-7 -bottom-5 h-9 w-4 rotate-6 rounded-sm ${FILLS[(index + 2) % FILLS.length]}`}
              />
            </header>
            <ul className="space-y-5 px-5 pt-6 pb-7">
              {items.map((item) => (
                <li key={item.name} className="flex gap-4">
                  <ItemTile item={item} fill={fill} />
                  <div className="min-w-0 pt-0.5">
                    <h3 className="text-lg leading-tight font-bold">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:decoration-primary underline decoration-2 underline-offset-4"
                        >
                          {item.name}
                        </a>
                      ) : (
                        item.name
                      )}
                    </h3>
                    {item.note && (
                      <p className="text-muted-foreground mt-1 leading-snug first-letter:uppercase">
                        {withCode(item.note)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
