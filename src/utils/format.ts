import type { MultiCompareResult } from "./compare";

export type SortOrder = "original" | "asc" | "desc";

const SORT_CYCLE: SortOrder[] = ["original", "asc", "desc"];

export function splitByDelimiter(value: string, delimiter: string): string {
  if (!delimiter) return value;
  return value
    .split(delimiter)
    .map((s) => s.trim())
    .join("\n");
}

export function sortItems(items: string[], order: SortOrder): string[] {
  if (order === "original") return items;
  const sorted = [...items].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" })
  );
  return order === "desc" ? sorted.reverse() : sorted;
}

export function cycleSortOrder(current: SortOrder): SortOrder {
  const idx = SORT_CYCLE.indexOf(current);
  return SORT_CYCLE[(idx + 1) % SORT_CYCLE.length];
}

export function escapeCsvField(s: string | undefined): string {
  if (!s) return "";
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function toCSV(
  result: MultiCompareResult,
  lists: { label: string }[]
): string {
  const columns = [
    { header: "Intersection", items: result.intersection },
    ...result.onlyIn.map((items, i) => ({
      header: `Only in ${lists[i].label}`,
      items,
    })),
  ];

  const maxLen = Math.max(...columns.map((c) => c.items.length), 0);
  const lines = [columns.map((c) => c.header).join(",")];
  for (let i = 0; i < maxLen; i++) {
    lines.push(columns.map((c) => escapeCsvField(c.items[i])).join(","));
  }
  return lines.join("\n");
}
