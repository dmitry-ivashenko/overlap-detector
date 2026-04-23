import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ResultSection } from "../ResultSection";

describe("ResultSection", () => {
  const defaultProps = {
    title: "Intersection",
    items: ["apple", "banana", "cherry"],
    color: "#22c55e",
    sortOrder: "original" as const,
    onSortChange: vi.fn(),
  };

  it("renders title and items", () => {
    render(<ResultSection {...defaultProps} />);
    expect(screen.getByText("Intersection")).toBeInTheDocument();
    expect(screen.getByText("apple")).toBeInTheDocument();
    expect(screen.getByText("banana")).toBeInTheDocument();
    expect(screen.getByText("cherry")).toBeInTheDocument();
  });

  it("shows item count badge", () => {
    render(<ResultSection {...defaultProps} />);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("shows Empty when no items", () => {
    render(<ResultSection {...defaultProps} items={[]} />);
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });

  it("hides Copy button when empty", () => {
    render(<ResultSection {...defaultProps} items={[]} />);
    expect(screen.queryByText("Copy")).not.toBeInTheDocument();
  });

  it("shows Copy button when items exist", () => {
    render(<ResultSection {...defaultProps} />);
    expect(screen.getByText("Copy")).toBeInTheDocument();
  });

  it("calls onSortChange when sort button clicked", () => {
    const onSortChange = vi.fn();
    render(<ResultSection {...defaultProps} onSortChange={onSortChange} />);
    fireEvent.click(screen.getByText("Original"));
    expect(onSortChange).toHaveBeenCalledWith("asc");
  });

  it("displays sorted items when sortOrder is asc", () => {
    render(<ResultSection {...defaultProps} sortOrder="asc" />);
    const pre = screen.getByText("apple").closest("pre")!;
    const items = Array.from(pre.children).map((el) => el.textContent);
    expect(items).toEqual(["apple", "banana", "cherry"]);
  });

  it("displays reverse sorted items when sortOrder is desc", () => {
    render(<ResultSection {...defaultProps} sortOrder="desc" />);
    const pre = screen.getByText("apple").closest("pre")!;
    const items = Array.from(pre.children).map((el) => el.textContent);
    expect(items).toEqual(["cherry", "banana", "apple"]);
  });

  it("copies to clipboard on Copy click", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", {
      ...navigator,
      clipboard: { writeText },
    });
    render(<ResultSection {...defaultProps} />);
    fireEvent.click(screen.getByText("Copy"));
    expect(writeText).toHaveBeenCalledWith("apple\nbanana\ncherry");
    vi.unstubAllGlobals();
  });
});
