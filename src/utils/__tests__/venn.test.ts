import { describe, it, expect } from "vitest";
import { calcTwoWayVenn, calcThreeWayVenn } from "../venn";

describe("calcTwoWayVenn", () => {
  it("returns positive radii", () => {
    const g = calcTwoWayVenn(10, 10, 5);
    expect(g.rA).toBeGreaterThan(0);
    expect(g.rB).toBeGreaterThan(0);
  });

  it("places circles with A left of B", () => {
    const g = calcTwoWayVenn(10, 10, 5);
    expect(g.cxA).toBeLessThan(g.cxB);
  });

  it("has equal radii for equal sets", () => {
    const g = calcTwoWayVenn(10, 10, 5);
    expect(g.rA).toBeCloseTo(g.rB);
  });

  it("has larger radius for larger set", () => {
    const g = calcTwoWayVenn(100, 10, 5);
    expect(g.rA).toBeGreaterThan(g.rB);
  });

  it("places circles closer when overlap is large", () => {
    const noOverlap = calcTwoWayVenn(10, 10, 0);
    const fullOverlap = calcTwoWayVenn(10, 10, 10);
    const distNo = noOverlap.cxB - noOverlap.cxA;
    const distFull = fullOverlap.cxB - fullOverlap.cxA;
    expect(distFull).toBeLessThan(distNo);
  });

  it("handles zero-size list gracefully", () => {
    const g = calcTwoWayVenn(0, 10, 0);
    expect(g.rA).toBeGreaterThan(0);
    expect(g.rB).toBeGreaterThan(0);
  });

  it("places label A left of label B", () => {
    const g = calcTwoWayVenn(10, 10, 5);
    expect(g.labelAx).toBeLessThan(g.labelBx);
  });
});

describe("calcThreeWayVenn", () => {
  it("returns positive radius", () => {
    const g = calcThreeWayVenn(10, 10, 10, 5);
    expect(g.r).toBeGreaterThan(0);
  });

  it("places A above B and C", () => {
    const g = calcThreeWayVenn(10, 10, 10, 5);
    expect(g.cyA).toBeLessThan(g.cyB);
    expect(g.cyA).toBeLessThan(g.cyC);
  });

  it("places B left of C", () => {
    const g = calcThreeWayVenn(10, 10, 10, 5);
    expect(g.cxB).toBeLessThan(g.cxC);
  });
});
