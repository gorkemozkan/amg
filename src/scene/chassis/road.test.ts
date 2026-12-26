import { describe, expect, it } from "vitest";
import { AXLE_Z, WHEEL_Y } from "../models/layout";
import { type Corner, carrierPoint, corners, wheelTravel } from "./road";

const [frontLeft, frontRight, rearLeft] = corners as Corner[];

describe("wheelTravel", () => {
  it("is zero on a smooth road", () => {
    expect(wheelTravel(12, frontLeft, 0)).toBeCloseTo(0);
  });

  it("lifts the rear wheel where the front wheel was lifted", () => {
    const wheelbaseAngle = (AXLE_Z * 2) / WHEEL_Y;
    expect(wheelTravel(5 + wheelbaseAngle, rearLeft, 1)).toBeCloseTo(
      wheelTravel(5, frontLeft, 1),
    );
  });

  it("stays within the travel of the springs", () => {
    for (let angle = 0; angle < 60; angle += 0.5) {
      expect(Math.abs(wheelTravel(angle, frontRight, 1))).toBeLessThan(0.041);
    }
  });
});

describe("carrierPoint", () => {
  it("mirrors a point to the right side", () => {
    expect(carrierPoint(frontRight, [0.6, 0.3, 1.4], 0, 0)).toEqual([
      expect.closeTo(-0.6),
      0.3,
      expect.closeTo(1.4),
    ]);
  });

  it("moves the steering arms the same way on both sides", () => {
    const arm = [0.66, 0.26, 1.48] as [number, number, number];
    const [left] = carrierPoint(frontLeft, arm, 0, 1);
    const [right] = carrierPoint(frontRight, arm, 0, 1);
    expect(left).toBeGreaterThan(0.66);
    expect(right).toBeGreaterThan(-0.66);
  });

  it("does not steer the rear wheels", () => {
    const [x] = carrierPoint(rearLeft, [0.66, 0.26, -1.48], 0, 1);
    expect(x).toBeCloseTo(0.66);
  });
});
