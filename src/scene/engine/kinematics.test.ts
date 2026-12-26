import { describe, expect, it } from "vitest";
import {
  CRANK_THROW,
  cylinders,
  oilPressure,
  pistonHeight,
  ROD_LENGTH,
  strokeAt,
  valveLift,
} from "./kinematics";

const [first, second, third, fourth] = cylinders;
const HALF_TURN = Math.PI;

describe("engine kinematics", () => {
  it("moves a piston by twice the crank throw", () => {
    const top = pistonHeight(0, first.firesAt);
    const bottom = pistonHeight(HALF_TURN, first.firesAt);
    expect(top).toBeCloseTo(ROD_LENGTH + CRANK_THROW);
    expect(top - bottom).toBeCloseTo(CRANK_THROW * 2);
  });

  it("moves the outer pistons together, opposite to the inner ones", () => {
    const heights = cylinders.map((c) => pistonHeight(0.3, c.firesAt));
    expect(heights[0]).toBeCloseTo(heights[3]);
    expect(heights[1]).toBeCloseTo(heights[2]);
    expect(heights[0]).toBeGreaterThan(heights[1]);
  });

  it("fires in the order 1-3-4-2, half a turn apart", () => {
    [first, third, fourth, second].forEach(({ firesAt }, index) => {
      const { stroke } = strokeAt(index * HALF_TURN + 0.01, firesAt);
      expect(stroke).toBe("power");
    });
  });

  it("keeps the valves shut while the mixture is squeezed and burnt", () => {
    for (const angle of [-1.5, -0.5, 0, 0.5, 1.5]) {
      expect(valveLift(angle, 0, "intake")).toBe(0);
      expect(valveLift(angle, 0, "exhaust")).toBe(0);
    }
  });

  it("opens each valve in the middle of its stroke", () => {
    expect(valveLift(HALF_TURN * 1.5, 0, "exhaust")).toBeGreaterThan(0.9);
    expect(valveLift(HALF_TURN * 2.5, 0, "intake")).toBeGreaterThan(0.9);
  });

  it("brings oil to the bearings before the chain tensioner", () => {
    expect(oilPressure(3.6, "bearings")).toBe(1);
    expect(oilPressure(3.6, "tensioner")).toBe(0);
    expect(oilPressure(Number.POSITIVE_INFINITY, "tensioner")).toBe(1);
  });
});
