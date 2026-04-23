import { useMemo, useState } from "react";
import { ListInput } from "./components/ListInput";
import { ResultSection } from "./components/ResultSection";
import { Statistics } from "./components/Statistics";
import { compareLists, type CompareOptions } from "./utils/compare";
import "./App.css";

export default function App() {
  const [listA, setListA] = useState("");
  const [listB, setListB] = useState("");
  const [options, setOptions] = useState<CompareOptions>({
    trimWhitespace: true,
    ignoreCase: false,
    ignoreEmpty: true,
  });

  const result = useMemo(
    () => compareLists(listA, listB, options),
    [listA, listB, options]
  );

  const toggleOption = (key: keyof CompareOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasInput = listA.trim().length > 0 || listB.trim().length > 0;

  return (
    <div className="app">
      <header>
        <h1>Overlap Detector — Compare Two Lists Online</h1>
        <p className="subtitle">
          Paste any two lists to instantly find intersections, unique items, and detailed statistics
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
      </div>

      <div className="inputs">
        <ListInput
          label="List A"
          value={listA}
          onChange={setListA}
          placeholder={"one item per line\napple\nbanana\ncherry"}
          count={result.stats.totalA}
        />
        <ListInput
          label="List B"
          value={listB}
          onChange={setListB}
          placeholder={"one item per line\nbanana\ndate\nfig"}
          count={result.stats.totalB}
        />
      </div>

      {hasInput && (
        <>
          <Statistics stats={result.stats} />

          <div className="results">
            <ResultSection
              title="Intersection (A & B)"
              items={result.intersection}
              color="#22c55e"
            />
            <ResultSection
              title="Only in A"
              items={result.onlyA}
              color="#3b82f6"
            />
            <ResultSection
              title="Only in B"
              items={result.onlyB}
              color="#f59e0b"
            />
          </div>
        </>
      )}
    </div>
  );
}
