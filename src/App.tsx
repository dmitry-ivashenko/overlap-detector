import { useMemo, useState } from "react";
import { ListInput } from "./components/ListInput";
import { ResultSection } from "./components/ResultSection";
import { Statistics } from "./components/Statistics";
import { VennDiagram } from "./components/VennDiagram";
import { ExportButtons } from "./components/ExportButtons";
import { compareMultipleLists, type CompareOptions } from "./utils/compare";
import type { SortOrder } from "./utils/format";
import {
  type ListEntry,
  addListEntry,
  removeListEntry,
  swapListValues,
  clearAllLists,
} from "./utils/lists";
import "./App.css";

const COLORS = [
  "#3b82f6",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#06b6d4",
  "#84cc16",
];

let nextId = 2;

export default function App() {
  const [lists, setLists] = useState<ListEntry[]>([
    { id: "0", label: "A", value: "" },
    { id: "1", label: "B", value: "" },
  ]);
  const [options, setOptions] = useState<CompareOptions>({
    trimWhitespace: true,
    ignoreCase: false,
    ignoreEmpty: true,
  });
  const [sortOrder, setSortOrder] = useState<SortOrder>("original");

  const result = useMemo(
    () => compareMultipleLists(lists, options),
    [lists, options]
  );

  const toggleOption = (key: keyof CompareOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateList = (id: string, value: string) => {
    setLists((prev) => prev.map((l) => (l.id === id ? { ...l, value } : l)));
  };

  const handleAddList = () => {
    const res = addListEntry(lists, nextId);
    nextId = res.nextId;
    setLists(res.lists);
  };

  const handleRemoveList = (id: string) => {
    setLists((prev) => removeListEntry(prev, id));
  };

  const handleSwap = (i: number, j: number) => {
    setLists((prev) => swapListValues(prev, i, j));
  };

  const handleClear = () => {
    setLists((prev) => clearAllLists(prev));
  };

  const hasInput = lists.some((l) => l.value.trim().length > 0);

  return (
    <div className="app">
      <header>
        <h1>Overlap Detector — Compare Lists Online</h1>
        <p className="subtitle">
          Paste any lists to instantly find intersections, unique items, and
          detailed statistics
        </p>
      </header>

      <div className="options">
        <label>
          <input
            type="checkbox"
            checked={options.trimWhitespace}
            onChange={() => toggleOption("trimWhitespace")}
          />
          Trim whitespace
        </label>
        <label>
          <input
            type="checkbox"
            checked={options.ignoreCase}
            onChange={() => toggleOption("ignoreCase")}
          />
          Ignore case
        </label>
        <label>
          <input
            type="checkbox"
            checked={options.ignoreEmpty}
            onChange={() => toggleOption("ignoreEmpty")}
          />
          Skip empty lines
        </label>
        {hasInput && (
          <button className="clear-btn" onClick={handleClear}>
            Clear all
          </button>
        )}
      </div>

      <div className="inputs-multi">
        {lists.map((entry, i) => (
          <div key={entry.id} className="input-col" style={{ "--list-color": COLORS[i % COLORS.length] } as React.CSSProperties}>
            <ListInput
              label={`List ${entry.label}`}
              value={entry.value}
              onChange={(v) => updateList(entry.id, v)}
              placeholder={"one item per line"}
              count={result.stats.lists[i]?.total ?? 0}
            />
            {lists.length > 2 && (
              <button
                className="remove-list-btn"
                onClick={() => handleRemoveList(entry.id)}
                title={`Remove List ${entry.label}`}
              >
                &times;
              </button>
            )}
            {i < lists.length - 1 && (
              <button
                className="swap-btn-inline"
                onClick={() => handleSwap(i, i + 1)}
                title="Swap"
              >
                &#8652;
              </button>
            )}
          </div>
        ))}
        {lists.length < 8 && (
          <button className="add-list-btn" onClick={handleAddList}>
            + Add list
          </button>
        )}
      </div>

      {hasInput && (
        <>
          <div className="results-multi">
            <ResultSection
              title={`Intersection (all ${lists.length})`}
              items={result.intersection}
              color="#22c55e"
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
            />
            {result.onlyIn.map((items, i) => (
              <ResultSection
                key={lists[i].id}
                title={`Only in ${lists[i].label}`}
                items={items}
                color={COLORS[i % COLORS.length]}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
              />
            ))}
          </div>
          <ExportButtons result={result} lists={lists} />
          {lists.length === 2 && (
            <VennDiagram
              onlyA={result.onlyIn[0].length}
              onlyB={result.onlyIn[1].length}
              intersection={result.stats.intersectionSize}
            />
          )}
          {lists.length === 3 && (
            <VennDiagram
              onlyA={result.onlyIn[0].length}
              onlyB={result.onlyIn[1].length}
              onlyC={result.onlyIn[2].length}
              intersection={result.stats.intersectionSize}
            />
          )}
          <Statistics stats={result.stats} />
        </>
      )}
    </div>
  );
}
