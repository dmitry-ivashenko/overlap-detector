import { useState } from "react";

interface ResultSectionProps {
  title: string;
  items: string[];
  color: string;
}

export function ResultSection({ title, items, color }: ResultSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(items.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="result-section">
      <div className="result-header">
        <h3>
          <span className="dot" style={{ background: color }} />
          {title}
          <span className="badge">{items.length}</span>
        </h3>
        {items.length > 0 && (
          <button className="copy-btn" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy"}
          </button>
        )}
      </div>
      {items.length > 0 ? (
        <pre className="result-list">
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </pre>
      ) : (
        <div className="result-empty">Empty</div>
      )}
    </div>
  );
}
