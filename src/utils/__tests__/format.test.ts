import { describe, it, expect } from "vitest";
import {
  splitByDelimiter,
  sortItems,
  cycleSortOrder,
  escapeCsvField,
  toCSV,
} from "../format";
import type { MultiCompareResult } from "../compare";

describe("splitByDelimiter", () => {
  it("splits comma-separated values", () => {
    expect(splitByDelimiter("a, b, c", ",")).toBe("a\nb\nc");
  });

  it("splits by semicolon", () => {
    expect(splitByDelimiter("x;y;z", ";")).toBe("x\ny\nz");
  });

  it("trims whitespace around items", () => {
    expect(splitByDelimiter("  a ,  b ,  c  ", ",")).toBe("a\nb\nc");
  });

  it("returns original value if delimiter is empty", () => {
    expect(splitByDelimiter("abc", "")).toBe("abc");
  });

  it("handles single item (no delimiter found)", () => {
    expect(splitByDelimiter("hello", ",")).toBe("hello");
  });

  it("handles multi-char delimiter", () => {
    expect(splitByDelimiter("a::b::c", "::")).toBe("a\nb\nc");
  });
});

describe("sortItems", () => {
  it("returns original order for 'original'", () => {
    const items = ["cherry", "apple", "banana"];
    expect(sortItems(items, "original")).toBe(items);
  });

  it("sorts ascending", () => {
    expect(sortItems(["cherry", "apple", "banana"], "asc")).toEqual([
      "apple",
      "banana",
      "cherry",
    ]);
  });

  it("sorts descending", () => {
    expect(sortItems(["cherry", "apple", "banana"], "desc")).toEqual([
      "cherry",
      "banana",
      "apple",
    ]);
  });

  it("handles empty array", () => {
    expect(sortItems([], "asc")).toEqual([]);
  });

  it("does not mutate original array", () => {
    const items = ["b", "a"];
    sortItems(items, "asc");
    expect(items).toEqual(["b", "a"]);
  });
});

describe("cycleSortOrder", () => {
  it("cycles original -> asc", () => {
    expect(cycleSortOrder("original")).toBe("asc");
  });

  it("cycles asc -> desc", () => {
    expect(cycleSortOrder("asc")).toBe("desc");
  });

  it("cycles desc -> original", () => {
    expect(cycleSortOrder("desc")).toBe("original");
  });
});

describe("escapeCsvField", () => {
  it("returns empty string for undefined", () => {
    expect(escapeCsvField(undefined)).toBe("");
  });

  it("returns plain strings as-is", () => {
    expect(escapeCsvField("hello")).toBe("hello");
  });

  it("wraps strings with commas in quotes", () => {
    expect(escapeCsvField("a,b")).toBe('"a,b"');
  });

  it("escapes double quotes", () => {
    expect(escapeCsvField('say "hi"')).toBe('"say ""hi"""');
  });

  it("wraps strings with newlines in quotes", () => {
    expect(escapeCsvField("line1\nline2")).toBe('"line1\nline2"');
  });
});

describe("toCSV", () => {
  const makeResult = (
    intersection: string[],
    onlyIn: string[][]
  ): MultiCompareResult => ({
    intersection,
    onlyIn,
    stats: {
      lists: [
        { label: "A", total: 0, unique: 0, duplicates: 0 },
        { label: "B", total: 0, unique: 0, duplicates: 0 },
      ],
      intersectionSize: intersection.length,
      overlapPercents: [0, 0],
    },
  });

  it("generates correct header", () => {
    const csv = toCSV(makeResult([], [[], []]), [
      { label: "A" },
      { label: "B" },
    ]);
    expect(csv.split("\n")[0]).toBe("Intersection,Only in A,Only in B");
  });

  it("aligns columns of different lengths", () => {
    const csv = toCSV(makeResult(["x"], [["a", "b"], ["c"]]), [
      { label: "A" },
      { label: "B" },
    ]);
    const lines = csv.split("\n");
    expect(lines).toHaveLength(3); // header + 2 data rows
    expect(lines[1]).toBe("x,a,c");
    expect(lines[2]).toBe(",b,");
  });

  it("handles empty result", () => {
    const csv = toCSV(makeResult([], [[], []]), [
      { label: "A" },
      { label: "B" },
    ]);
    expect(csv).toBe("Intersection,Only in A,Only in B");
  });
});
