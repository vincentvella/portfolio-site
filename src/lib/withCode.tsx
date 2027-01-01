/** Text between backticks, as in `@theme`, is code. */
export function withCode(text: string) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="text-[0.9em] font-medium">
        {part}
      </code>
    ) : (
      part
    ),
  );
}
