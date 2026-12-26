import { describe, expect, it } from "vitest";
import { AXLE_Z } from "../models/layout";
import { getPanel } from "./panels";
import { onFront, onRear, onSide, onTop, skinDistance } from "./skin";

/** Metres the skin may differ from the published size of the W204. */
const TOLERANCE = 0.03;
const near = (actual: number, expected: number) =>
  expect(Math.abs(actual - expected)).toBeLessThan(TOLERANCE);

it("has the size of a W204", () => {
  near(onFront(0, 0.45)[2] - onRear(0, 0.45)[2], 4.58);
  near(onTop(0, -0.45)[1], 1.447);
  near(onSide(AXLE_Z, 0.7)[0] * 2, 1.77);
});

describe("panels", () => {
  it.each([
    "headlight",
    "grille",
    "tailLight",
    "sideWindows",
    "roofGlass",
    "metal",
  ] as const)("cuts %s from the skin", (name) => {
    const { points, triangles } = getPanel(name);
    expect(triangles.length).toBeGreaterThan(0);
    for (const index of new Set(triangles)) {
      // Cut edges run straight between points, so they sit just off the skin.
      expect(Math.abs(skinDistance(...points[index]))).toBeLessThan(0.02);
    }
  });
});
