const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(date: string) {
  const [m, y] = date.split("/").map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

/** "07/2024" and nothing read as "Jul 2024 to now". */
export function formatSpan(start: string, end?: string) {
  return `${formatDate(start)} to ${end ? formatDate(end) : "now"}`;
}
