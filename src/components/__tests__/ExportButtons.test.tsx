import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ExportButtons } from "../ExportButtons";
import type { MultiCompareResult } from "../../utils/compare";

const mockResult: MultiCompareResult = {
  intersection: ["b"],
  onlyIn: [["a"], ["c"]],
  stats: {
    lists: [
      { label: "A", total: 2, unique: 2, duplicates: 0 },
      { label: "B", total: 2, unique: 2, duplicates: 0 },
    ],
    intersectionSize: 1,
    overlapPercents: [50, 50],
  },
};

describe("ExportButtons", () => {
  it("renders CSV and JSON buttons", () => {
    render(
      <ExportButtons
        result={mockResult}
        lists={[{ label: "A" }, { label: "B" }]}
      />
    );
    expect(screen.getByText("Export CSV")).toBeInTheDocument();
    expect(screen.getByText("Export JSON")).toBeInTheDocument();
  });

  it("triggers download on CSV click", () => {
    const createObjectURL = vi.fn().mockReturnValue("blob:url");
    const revokeObjectURL = vi.fn();
    vi.stubGlobal("URL", { ...URL, createObjectURL, revokeObjectURL });

    render(
      <ExportButtons
        result={mockResult}
        lists={[{ label: "A" }, { label: "B" }]}
      />
    );
    fireEvent.click(screen.getByText("Export CSV"));
    expect(createObjectURL).toHaveBeenCalled();
    expect(revokeObjectURL).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("triggers download on JSON click", () => {
    const createObjectURL = vi.fn().mockReturnValue("blob:url");
    const revokeObjectURL = vi.fn();
    vi.stubGlobal("URL", { ...URL, createObjectURL, revokeObjectURL });

    render(
      <ExportButtons
        result={mockResult}
        lists={[{ label: "A" }, { label: "B" }]}
      />
    );
    fireEvent.click(screen.getByText("Export JSON"));
    expect(createObjectURL).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
