import { useState, type DragEvent } from "react";
import { splitByDelimiter } from "../utils/format";

interface ListInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  count: number;
}

export function ListInput({
  label,
  value,
  onChange,
  placeholder,
  count,
}: ListInputProps) {
  const [delimiter, setDelimiter] = useState(",");
  const [dragOver, setDragOver] = useState(false);

  const handleSplit = () => {
    onChange(splitByDelimiter(value, delimiter));
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      className={`list-input${dragOver ? " drag-over" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="list-input-header">
        <label>{label}</label>
        <span className="count">{count} items</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        spellCheck={false}
      />
      <div className="split-row">
        <input
          className="delimiter-input"
          value={delimiter}
          onChange={(e) => setDelimiter(e.target.value)}
          placeholder=","
        />
        <button className="split-btn" onClick={handleSplit}>
          Split by delimiter
        </button>
      </div>
    </div>
  );
}
