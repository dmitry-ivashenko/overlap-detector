export interface TwoWayVennGeometry {
  rA: number;
  rB: number;
  cxA: number;
  cxB: number;
  cx: number;
  cy: number;
  labelAx: number;
  labelBx: number;
}

export interface ThreeWayVennGeometry {
  r: number;
  cx: number;
  cy: number;
  cxA: number;
  cyA: number;
  cxB: number;
  cyB: number;
  cxC: number;
  cyC: number;
}

export function calcTwoWayVenn(
  onlyA: number,
  onlyB: number,
  intersection: number
): TwoWayVennGeometry {
  const sizeA = onlyA + intersection;
  const sizeB = onlyB + intersection;
  const maxSize = Math.max(sizeA, sizeB, 1);

  const maxR = 80;
  const minR = 30;
  const rA = minR + (maxR - minR) * Math.sqrt(sizeA / maxSize);
  const rB = minR + (maxR - minR) * Math.sqrt(sizeB / maxSize);

  const overlapRatio = intersection / Math.min(sizeA, sizeB || 1);
  const maxDist = rA + rB;
  const minDist = Math.abs(rA - rB);
  const dist = maxDist - (maxDist - minDist) * Math.min(overlapRatio, 1);

  const cx = 200;
  const cy = 100;
  const cxA = cx - dist / 2;
  const cxB = cx + dist / 2;
  const labelAx = cxA - dist * 0.25;
  const labelBx = cxB + dist * 0.25;

  return { rA, rB, cxA, cxB, cx, cy, labelAx, labelBx };
}

export function calcThreeWayVenn(
  _onlyA: number,
  _onlyB: number,
  _onlyC: number,
  _intersection: number
): ThreeWayVennGeometry {
  const r = 65;
  const cx = 200;
  const cy = 120;
  const spread = 40;

  return {
    r,
    cx,
    cy,
    cxA: cx,
    cyA: cy - spread,
    cxB: cx - spread * 0.87,
    cyB: cy + spread * 0.5,
    cxC: cx + spread * 0.87,
    cyC: cy + spread * 0.5,
  };
}
