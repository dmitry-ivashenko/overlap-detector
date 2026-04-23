import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ListInput } from "../ListInput";

describe("ListInput", () => {
  const defaultProps = {
    label: "List A",
    value: "",
    onChange: vi.fn(),
    placeholder: "type here",
    count: 0,
  };

  it("renders label and textarea", () => {
    render(<ListInput {...defaultProps} />);
    expect(screen.getByText("List A")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("type here")).toBeInTheDocument();
  });

  it("displays item count", () => {
    render(<ListInput {...defaultProps} count={5} />);
    expect(screen.getByText("5 items")).toBeInTheDocument();
  });

  it("calls onChange when typing", () => {
    const onChange = vi.fn();
    render(<ListInput {...defaultProps} onChange={onChange} />);
    fireEvent.change(screen.getByPlaceholderText("type here"), {
      target: { value: "hello" },
    });
    expect(onChange).toHaveBeenCalledWith("hello");
  });

  it("splits by delimiter on button click", () => {
    const onChange = vi.fn();
    render(
      <ListInput {...defaultProps} value="a, b, c" onChange={onChange} />
    );
    fireEvent.click(screen.getByText("Split by delimiter"));
    expect(onChange).toHaveBeenCalledWith("a\nb\nc");
  });

  it("uses custom delimiter", () => {
    const onChange = vi.fn();
    render(
      <ListInput {...defaultProps} value="a;b;c" onChange={onChange} />
    );
    const delimiterInput = screen.getByPlaceholderText(",");
    fireEvent.change(delimiterInput, { target: { value: ";" } });
    fireEvent.click(screen.getByText("Split by delimiter"));
    expect(onChange).toHaveBeenCalledWith("a\nb\nc");
  });

  it("applies drag-over class on dragover", () => {
    render(<ListInput {...defaultProps} />);
    const container = screen.getByText("List A").closest(".list-input")!;
    fireEvent.dragOver(container);
    expect(container).toHaveClass("drag-over");
  });

  it("removes drag-over class on dragleave", () => {
    render(<ListInput {...defaultProps} />);
    const container = screen.getByText("List A").closest(".list-input")!;
    fireEvent.dragOver(container);
    fireEvent.dragLeave(container);
    expect(container).not.toHaveClass("drag-over");
  });
});
