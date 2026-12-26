import { describe, expect, it } from "vitest";
import { createLoop } from "./loop-path";

const RADIUS = 1;
const loop = createLoop([
  { x: 0, y: 0, radius: RADIUS },
  { x: 0, y: 10, radius: RADIUS },
]);

describe("createLoop", () => {
  it("adds the straight stretches and one full turn", () => {
    expect(loop.length).toBeCloseTo(20 + 2 * Math.PI * RADIUS);
  });

  it("runs clockwise: up on the left and down on the right", () => {
    expect(loop.at(5)).toMatchObject({ x: expect.closeTo(-1) });
    expect(loop.at(5).y).toBeCloseTo(5);
    expect(loop.at(15 + Math.PI).x).toBeCloseTo(1);
    expect(loop.at(15 + Math.PI).y).toBeCloseTo(5);
  });

  it("passes over the far pulley", () => {
    expect(loop.at(10 + Math.PI / 2).y).toBeCloseTo(11);
  });

  it("closes without a jump", () => {
    const [start, end] = [loop.at(0), loop.at(loop.length - 1e-6)];
    expect(end.x).toBeCloseTo(start.x);
    expect(end.y).toBeCloseTo(start.y);
  });
});
