import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "../../App";

function getTextareas() {
  return screen.getAllByRole("textbox").filter(
    (el) => el.tagName.toLowerCase() === "textarea"
  ) as HTMLTextAreaElement[];
}

describe("App", () => {
  it("renders without crashing", () => {
    render(<App />);
    expect(
      screen.getByText("Overlap Detector — Compare Lists Online")
    ).toBeInTheDocument();
  });

  it("renders two textareas by default", () => {
    render(<App />);
    expect(getTextareas()).toHaveLength(2);
  });

  it("shows results when text is entered", () => {
    render(<App />);
    const textareas = getTextareas();
    fireEvent.change(textareas[0], { target: { value: "a\nb\nc" } });
    fireEvent.change(textareas[1], { target: { value: "b\nc\nd" } });
    expect(screen.getByText("Intersection (all 2)")).toBeInTheDocument();
    expect(screen.getByText("Statistics")).toBeInTheDocument();
  });

  it("shows Clear all button when input exists", () => {
    render(<App />);
    expect(screen.queryByText("Clear all")).not.toBeInTheDocument();
    const textareas = getTextareas();
    fireEvent.change(textareas[0], { target: { value: "hello" } });
    expect(screen.getByText("Clear all")).toBeInTheDocument();
  });

  it("clears all lists on Clear all click", () => {
    render(<App />);
    const textareas = getTextareas();
    fireEvent.change(textareas[0], { target: { value: "hello" } });
    fireEvent.change(textareas[1], { target: { value: "world" } });
    fireEvent.click(screen.getByText("Clear all"));
    const updated = getTextareas();
    expect(updated[0].value).toBe("");
    expect(updated[1].value).toBe("");
  });

  it("adds a third list on Add list click", () => {
    render(<App />);
    fireEvent.click(screen.getByText("+ Add list"));
    expect(getTextareas()).toHaveLength(3);
    expect(screen.getByText("List C")).toBeInTheDocument();
  });

  it("removes a list when x is clicked (min 2 remain)", () => {
    render(<App />);
    fireEvent.click(screen.getByText("+ Add list"));
    expect(getTextareas()).toHaveLength(3);
    const removeBtn = screen.getByTitle("Remove List C");
    fireEvent.click(removeBtn);
    expect(getTextareas()).toHaveLength(2);
  });

  it("does not show remove buttons with only 2 lists", () => {
    render(<App />);
    expect(screen.queryByTitle("Remove List A")).not.toBeInTheDocument();
    expect(screen.queryByTitle("Remove List B")).not.toBeInTheDocument();
  });
});
