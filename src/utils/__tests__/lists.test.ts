import { describe, it, expect } from "vitest";
import {
  genLabel,
  addListEntry,
  removeListEntry,
  swapListValues,
  clearAllLists,
  type ListEntry,
} from "../lists";

describe("genLabel", () => {
  it("returns A for 0", () => {
    expect(genLabel(0)).toBe("A");
  });

  it("returns B for 1", () => {
    expect(genLabel(1)).toBe("B");
  });

  it("returns Z for 25", () => {
    expect(genLabel(25)).toBe("Z");
  });
});

const makeLists = (): ListEntry[] => [
  { id: "0", label: "A", value: "foo" },
  { id: "1", label: "B", value: "bar" },
];

describe("addListEntry", () => {
  it("adds a new list with correct label", () => {
    const { lists, nextId } = addListEntry(makeLists(), 2);
    expect(lists).toHaveLength(3);
    expect(lists[2].label).toBe("C");
    expect(lists[2].value).toBe("");
    expect(lists[2].id).toBe("2");
    expect(nextId).toBe(3);
  });

  it("does not mutate original array", () => {
    const original = makeLists();
    addListEntry(original, 2);
    expect(original).toHaveLength(2);
  });
});

describe("removeListEntry", () => {
  it("removes list by id", () => {
    const lists = [
      { id: "0", label: "A", value: "foo" },
      { id: "1", label: "B", value: "bar" },
      { id: "2", label: "C", value: "baz" },
    ];
    const result = removeListEntry(lists, "1");
    expect(result).toHaveLength(2);
    expect(result.map((l) => l.value)).toEqual(["foo", "baz"]);
  });

  it("relabels remaining lists", () => {
    const lists = [
      { id: "0", label: "A", value: "" },
      { id: "1", label: "B", value: "" },
      { id: "2", label: "C", value: "" },
    ];
    const result = removeListEntry(lists, "0");
    expect(result.map((l) => l.label)).toEqual(["A", "B"]);
  });

  it("does not mutate original array", () => {
    const original = [
      { id: "0", label: "A", value: "" },
      { id: "1", label: "B", value: "" },
      { id: "2", label: "C", value: "" },
    ];
    removeListEntry(original, "1");
    expect(original).toHaveLength(3);
  });
});

describe("swapListValues", () => {
  it("swaps values between two lists", () => {
    const result = swapListValues(makeLists(), 0, 1);
    expect(result[0].value).toBe("bar");
    expect(result[1].value).toBe("foo");
  });

  it("preserves labels", () => {
    const result = swapListValues(makeLists(), 0, 1);
    expect(result[0].label).toBe("A");
    expect(result[1].label).toBe("B");
  });

  it("preserves ids", () => {
    const result = swapListValues(makeLists(), 0, 1);
    expect(result[0].id).toBe("0");
    expect(result[1].id).toBe("1");
  });

  it("does not mutate original array", () => {
    const original = makeLists();
    swapListValues(original, 0, 1);
    expect(original[0].value).toBe("foo");
  });
});

describe("clearAllLists", () => {
  it("clears all values", () => {
    const result = clearAllLists(makeLists());
    expect(result.every((l) => l.value === "")).toBe(true);
  });

  it("preserves labels and ids", () => {
    const result = clearAllLists(makeLists());
    expect(result[0].label).toBe("A");
    expect(result[0].id).toBe("0");
    expect(result[1].label).toBe("B");
  });

  it("does not mutate original array", () => {
    const original = makeLists();
    clearAllLists(original);
    expect(original[0].value).toBe("foo");
  });
});
