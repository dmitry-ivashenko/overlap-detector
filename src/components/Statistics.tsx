import type { MultiCompareStats } from "../utils/compare";

interface StatisticsProps {
  stats: MultiCompareStats;
}

export function Statistics({ stats }: StatisticsProps) {
  return (
    <div className="statistics">
      <h3>Statistics</h3>
      <div className="stats-grid">
        {stats.lists.map((ls, i) => (
          <div className="stat-group" key={i}>
            <h4>List {ls.label}</h4>
            <div className="stat-row">
              <span>Total:</span>
              <strong>{ls.total}</strong>
            </div>
            <div className="stat-row">
              <span>Unique:</span>
              <strong>{ls.unique}</strong>
            </div>
            <div className="stat-row">
              <span>Duplicates:</span>
              <strong>{ls.duplicates}</strong>
            </div>
          </div>
        ))}
        <div className="stat-group">
          <h4>Overlap</h4>
          <div className="stat-row">
            <span>Intersection:</span>
            <strong>{stats.intersectionSize}</strong>
          </div>
          {stats.overlapPercents.map((pct, i) => (
            <div className="stat-row" key={i}>
              <span>% of {stats.lists[i].label}:</span>
              <strong>{pct.toFixed(1)}%</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
