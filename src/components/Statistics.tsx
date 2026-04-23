import type { CompareStats } from "../utils/compare";

interface StatisticsProps {
  stats: CompareStats;
}

export function Statistics({ stats }: StatisticsProps) {
  return (
    <div className="statistics">
      <h3>Statistics</h3>
      <div className="stats-grid">
        <div className="stat-group">
          <h4>List A</h4>
          <div className="stat-row">
            <span>Total:</span>
            <strong>{stats.totalA}</strong>
          </div>
          <div className="stat-row">
            <span>Unique:</span>
            <strong>{stats.uniqueA}</strong>
          </div>
          <div className="stat-row">
            <span>Duplicates:</span>
            <strong>{stats.duplicatesA}</strong>
          </div>
        </div>
        <div className="stat-group">
          <h4>List B</h4>
          <div className="stat-row">
            <span>Total:</span>
            <strong>{stats.totalB}</strong>
          </div>
          <div className="stat-row">
            <span>Unique:</span>
            <strong>{stats.uniqueB}</strong>
          </div>
          <div className="stat-row">
            <span>Duplicates:</span>
            <strong>{stats.duplicatesB}</strong>
          </div>
        </div>
        <div className="stat-group">
          <h4>Overlap</h4>
          <div className="stat-row">
            <span>Intersection:</span>
            <strong>{stats.intersectionSize}</strong>
          </div>
          <div className="stat-row">
            <span>Only in A:</span>
            <strong>{stats.onlyASize}</strong>
          </div>
          <div className="stat-row">
            <span>Only in B:</span>
            <strong>{stats.onlyBSize}</strong>
          </div>
          <div className="stat-row">
            <span>% of A:</span>
            <strong>{stats.overlapPercentA.toFixed(1)}%</strong>
          </div>
          <div className="stat-row">
            <span>% of B:</span>
            <strong>{stats.overlapPercentB.toFixed(1)}%</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
