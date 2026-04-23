import type { MultiCompareResult } from "../utils/compare";
import { toCSV } from "../utils/format";

interface ExportButtonsProps {
  result: MultiCompareResult;
  lists: { label: string }[];
}

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ExportButtons({ result, lists }: ExportButtonsProps) {
  const handleCSV = () => {
    download("overlap-results.csv", toCSV(result, lists), "text/csv");
  };

  const handleJSON = () => {
    const data = {
      intersection: result.intersection,
      onlyIn: Object.fromEntries(
        result.onlyIn.map((items, i) => [lists[i].label, items])
      ),
      stats: result.stats,
    };
    download(
      "overlap-results.json",
      JSON.stringify(data, null, 2),
      "application/json"
    );
  };

  return (
    <div className="export-buttons">
      <button className="export-btn" onClick={handleCSV}>
        Export CSV
      </button>
      <button className="export-btn" onClick={handleJSON}>
        Export JSON
      </button>
    </div>
  );
}
