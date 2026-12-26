import { describe, expect, it } from "vitest";
import {
  clutchSpeed,
  engagedClutches,
  type Gear,
  gearRatio,
  gears,
  outputSpeed,
  wheelSpeeds,
} from "./gearbox";

describe("gearRatio", () => {
  // Published ratios of the 722.6 behind four-cylinder engines.
  const published: [Gear, number][] = [
    ["1", 3.95],
    ["2", 2.42],
    ["3", 1.49],
    ["4", 1],
    ["5", 0.83],
    ["R", -3.15],
  ];
  it.each(published)("matches the published ratio in %s", (gear, ratio) => {
    expect(gearRatio(gear)).toBeCloseTo(ratio, 1);
    expect(Math.abs((gearRatio(gear) ?? 0) - ratio)).toBeLessThan(0.01);
  });

  it("drives nothing in neutral", () => {
    expect(gearRatio("N")).toBeNull();
    expect(outputSpeed("N")).toBeCloseTo(0);
  });
});

describe("clutchSpeed", () => {
  it("is zero for every brake that is held", () => {
    for (const gear of gears) {
      const held = engagedClutches[gear].filter((id) => id.startsWith("B"));
      for (const id of held) expect(clutchSpeed(id, gear)).toBeCloseTo(0);
    }
  });
});

describe("wheelSpeeds", () => {
  it("splits the speed in a bend and keeps the average", () => {
    const { average, left, right } = wheelSpeeds("3", true);
    expect(left).toBeLessThan(right);
    expect((left + right) / 2).toBeCloseTo(average);
  });
});
