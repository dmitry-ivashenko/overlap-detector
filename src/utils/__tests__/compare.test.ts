import { describe, it, expect } from "vitest";
import {
  compareLists,
  compareMultipleLists,
  type CompareOptions,
} from "../compare";

const defaults: CompareOptions = {
  trimWhitespace: true,
  ignoreCase: false,
  ignoreEmpty: true,
};

describe("compareLists (2-list wrapper)", () => {
  it("finds intersection between two lists", () => {
    const r = compareLists("apple\nbanana\ncherry", "banana\ndate", defaults);
    expect(r.intersection).toEqual(["banana"]);
    expect(r.onlyA).toEqual(["apple", "cherry"]);
    expect(r.onlyB).toEqual(["date"]);
  });

  it("returns empty intersection for disjoint lists", () => {
    const r = compareLists("a\nb", "c\nd", defaults);
    expect(r.intersection).toEqual([]);
    expect(r.onlyA).toEqual(["a", "b"]);
    expect(r.onlyB).toEqual(["c", "d"]);
  });

  it("handles identical lists", () => {
    const r = compareLists("a\nb\nc", "a\nb\nc", defaults);
    expect(r.intersection).toEqual(["a", "b", "c"]);
    expect(r.onlyA).toEqual([]);
    expect(r.onlyB).toEqual([]);
  });

  it("handles empty lists", () => {
    const r = compareLists("", "", defaults);
    expect(r.intersection).toEqual([]);
    expect(r.stats.totalA).toBe(0);
    expect(r.stats.totalB).toBe(0);
  });

  it("handles one empty list", () => {
    const r = compareLists("a\nb", "", defaults);
    expect(r.intersection).toEqual([]);
    expect(r.onlyA).toEqual(["a", "b"]);
    expect(r.onlyB).toEqual([]);
  });

  it("deduplicates items within a list", () => {
    const r = compareLists("a\na\nb", "b\nb\nc", defaults);
    expect(r.intersection).toEqual(["b"]);
    expect(r.onlyA).toEqual(["a"]);
    expect(r.onlyB).toEqual(["c"]);
    expect(r.stats.duplicatesA).toBe(1);
    expect(r.stats.duplicatesB).toBe(1);
  });

  it("respects ignoreCase option", () => {
    const r = compareLists("Apple\nBanana", "apple\ncherry", {
      ...defaults,
      ignoreCase: true,
    });
    expect(r.intersection).toEqual(["Apple"]);
    expect(r.onlyA).toEqual(["Banana"]);
    expect(r.onlyB).toEqual(["cherry"]);
  });

  it("is case-sensitive by default", () => {
    const r = compareLists("Apple", "apple", defaults);
    expect(r.intersection).toEqual([]);
    expect(r.onlyA).toEqual(["Apple"]);
    expect(r.onlyB).toEqual(["apple"]);
  });

  it("trims whitespace when enabled", () => {
    const r = compareLists("  a  \n  b  ", "a\nb", defaults);
    expect(r.intersection).toEqual(["a", "b"]);
  });

  it("skips empty lines when enabled", () => {
    const r = compareLists("a\n\nb\n\n", "b\n\nc", defaults);
    expect(r.stats.totalA).toBe(2);
    expect(r.stats.totalB).toBe(2);
  });

  it("preserves empty lines when ignoreEmpty is false", () => {
    const r = compareLists("a\n\nb", "b\n\nc", {
      ...defaults,
      ignoreEmpty: false,
    });
    expect(r.stats.totalA).toBe(3);
    expect(r.intersection).toContain("");
  });

  it("calculates correct statistics", () => {
    const r = compareLists("a\nb\nc\na", "b\nc\nd\nd", defaults);
    expect(r.stats.totalA).toBe(4);
    expect(r.stats.totalB).toBe(4);
    expect(r.stats.uniqueA).toBe(3);
    expect(r.stats.uniqueB).toBe(3);
    expect(r.stats.duplicatesA).toBe(1);
    expect(r.stats.duplicatesB).toBe(1);
    expect(r.stats.intersectionSize).toBe(2);
    expect(r.stats.onlyASize).toBe(1);
    expect(r.stats.onlyBSize).toBe(1);
  });

  it("calculates overlap percentages", () => {
    const r = compareLists("a\nb\nc\nd", "c\nd", defaults);
    expect(r.stats.overlapPercentA).toBeCloseTo(50);
    expect(r.stats.overlapPercentB).toBeCloseTo(100);
  });

  it("handles zero division in overlap percent", () => {
    const r = compareLists("", "a", defaults);
    expect(r.stats.overlapPercentA).toBe(0);
  });
});

describe("compareMultipleLists", () => {
  it("works with 2 lists same as compareLists", () => {
    const r = compareMultipleLists(
      [
        { label: "A", value: "a\nb\nc" },
        { label: "B", value: "b\nc\nd" },
      ],
      defaults
    );
    expect(r.intersection).toEqual(["b", "c"]);
    expect(r.onlyIn[0]).toEqual(["a"]);
    expect(r.onlyIn[1]).toEqual(["d"]);
  });

  it("finds intersection across 3 lists", () => {
    const r = compareMultipleLists(
      [
        { label: "A", value: "a\nb\nc" },
        { label: "B", value: "b\nc\nd" },
        { label: "C", value: "c\nd\ne" },
      ],
      defaults
    );
    expect(r.intersection).toEqual(["c"]);
  });

  it("finds unique items for each of 3 lists", () => {
    const r = compareMultipleLists(
      [
        { label: "A", value: "a\nb\nc" },
        { label: "B", value: "b\nc\nd" },
        { label: "C", value: "c\nd\ne" },
      ],
      defaults
    );
    expect(r.onlyIn[0]).toEqual(["a"]);
    expect(r.onlyIn[1]).toEqual([]);
    expect(r.onlyIn[2]).toEqual(["e"]);
  });

  it("handles empty intersection across multiple lists", () => {
    const r = compareMultipleLists(
      [
        { label: "A", value: "a" },
        { label: "B", value: "b" },
        { label: "C", value: "c" },
      ],
      defaults
    );
    expect(r.intersection).toEqual([]);
    expect(r.onlyIn[0]).toEqual(["a"]);
    expect(r.onlyIn[1]).toEqual(["b"]);
    expect(r.onlyIn[2]).toEqual(["c"]);
  });

  it("returns correct stats for each list", () => {
    const r = compareMultipleLists(
      [
        { label: "A", value: "a\na\nb" },
        { label: "B", value: "b\nc" },
      ],
      defaults
    );
    expect(r.stats.lists[0]).toEqual({
      label: "A",
      total: 3,
      unique: 2,
      duplicates: 1,
    });
    expect(r.stats.lists[1]).toEqual({
      label: "B",
      total: 2,
      unique: 2,
      duplicates: 0,
    });
  });

  it("handles all empty lists", () => {
    const r = compareMultipleLists(
      [
        { label: "A", value: "" },
        { label: "B", value: "" },
      ],
      defaults
    );
    expect(r.intersection).toEqual([]);
    expect(r.stats.intersectionSize).toBe(0);
  });
});
