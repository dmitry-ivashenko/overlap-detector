import { useMemo, useState } from "react";
import { sortItems, cycleSortOrder, type SortOrder } from "../utils/format";

const SORT_LABELS: Record<SortOrder, string> = {
  original: "Original",
  asc: "A-Z",
  desc: "Z-A",
};

interface ResultSectionProps {
  title: string;
  items: string[];
  color: string;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
}

export function ResultSection({
  title,
  items,
  color,
  sortOrder,
  onSortChange,
}: ResultSectionProps) {
  const [copied, setCopied] = useState(false);

  const sorted = useMemo(() => sortItems(items, sortOrder), [items, sortOrder]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(sorted.join("\n"));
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
        <div className="result-actions">
          <button
            className="sort-btn"
            onClick={() => onSortChange(cycleSortOrder(sortOrder))}
          >
            {SORT_LABELS[sortOrder]}
          </button>
          {items.length > 0 && (
            <button className="copy-btn" onClick={handleCopy}>
              {copied ? "Copied!" : "Copy"}
            </button>
          )}
        </div>
      </div>
      {sorted.length > 0 ? (
        <pre className="result-list">
          {sorted.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </pre>
      ) : (
        <div className="result-empty">Empty</div>
      )}
    </div>
  );
}
