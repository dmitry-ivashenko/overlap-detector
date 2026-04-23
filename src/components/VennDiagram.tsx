import { calcTwoWayVenn, calcThreeWayVenn } from "../utils/venn";

interface VennDiagramProps {
  onlyA: number;
  onlyB: number;
  onlyC?: number;
  intersection: number;
}

export function VennDiagram({
  onlyA,
  onlyB,
  onlyC,
  intersection,
}: VennDiagramProps) {
  const total = onlyA + onlyB + (onlyC ?? 0) + intersection;
  if (total === 0) return null;

  if (onlyC !== undefined) {
    return (
      <ThreeWayVenn
        onlyA={onlyA}
        onlyB={onlyB}
        onlyC={onlyC}
        intersection={intersection}
      />
    );
  }

  return (
    <TwoWayVenn onlyA={onlyA} onlyB={onlyB} intersection={intersection} />
  );
}

function TwoWayVenn({
  onlyA,
  onlyB,
  intersection,
}: {
  onlyA: number;
  onlyB: number;
  intersection: number;
}) {
  const g = calcTwoWayVenn(onlyA, onlyB, intersection);

  return (
    <div className="venn-container">
      <svg viewBox="0 0 400 200" className="venn-svg">
        <circle cx={g.cxA} cy={g.cy} r={g.rA} fill="#3b82f6" opacity={0.35} />
        <circle cx={g.cxB} cy={g.cy} r={g.rB} fill="#f59e0b" opacity={0.35} />
        <text x={g.labelAx} y={g.cy - 10} textAnchor="middle" className="venn-label">A only</text>
        <text x={g.labelAx} y={g.cy + 14} textAnchor="middle" className="venn-number">{onlyA}</text>
        <text x={g.labelBx} y={g.cy - 10} textAnchor="middle" className="venn-label">B only</text>
        <text x={g.labelBx} y={g.cy + 14} textAnchor="middle" className="venn-number">{onlyB}</text>
        {intersection > 0 && (
          <>
            <text x={g.cx} y={g.cy - 10} textAnchor="middle" className="venn-label">Both</text>
            <text x={g.cx} y={g.cy + 14} textAnchor="middle" className="venn-number venn-number-green">{intersection}</text>
          </>
        )}
      </svg>
    </div>
  );
}

function ThreeWayVenn({
  onlyA,
  onlyB,
  onlyC,
  intersection,
}: {
  onlyA: number;
  onlyB: number;
  onlyC: number;
  intersection: number;
}) {
  const g = calcThreeWayVenn(onlyA, onlyB, onlyC, intersection);

  return (
    <div className="venn-container">
      <svg viewBox="0 0 400 240" className="venn-svg">
        <circle cx={g.cxA} cy={g.cyA} r={g.r} fill="#3b82f6" opacity={0.3} />
        <circle cx={g.cxB} cy={g.cyB} r={g.r} fill="#f59e0b" opacity={0.3} />
        <circle cx={g.cxC} cy={g.cyC} r={g.r} fill="#8b5cf6" opacity={0.3} />
        <text x={g.cxA} y={g.cyA - g.r + 15} textAnchor="middle" className="venn-label">A: {onlyA}</text>
        <text x={g.cxB - 20} y={g.cyB + g.r - 10} textAnchor="middle" className="venn-label">B: {onlyB}</text>
        <text x={g.cxC + 20} y={g.cyC + g.r - 10} textAnchor="middle" className="venn-label">C: {onlyC}</text>
        {intersection > 0 && (
          <text x={g.cx} y={g.cy + 5} textAnchor="middle" className="venn-number venn-number-green">{intersection}</text>
        )}
      </svg>
    </div>
  );
}
