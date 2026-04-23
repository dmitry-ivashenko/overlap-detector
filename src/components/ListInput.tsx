import { useState } from "react";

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

  const handleSplit = () => {
    if (!delimiter) return;
    onChange(value.split(delimiter).map((s) => s.trim()).join("\n"));
  };

  return (
    <div className="list-input">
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
