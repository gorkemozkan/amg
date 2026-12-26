import { describe, expect, it } from "vitest";
import { thermostatOpening, warmth } from "./thermostat";

describe("thermostatOpening", () => {
  it("stays shut while the engine warms up", () => {
    expect(thermostatOpening(20)).toBe(0);
    expect(thermostatOpening(87)).toBe(0);
  });

  it("opens gradually and then stays open", () => {
    expect(thermostatOpening(94.5)).toBeCloseTo(0.5);
    expect(thermostatOpening(110)).toBe(1);
  });
});

describe("warmth", () => {
  it("runs from cold to working temperature", () => {
    expect(warmth(20)).toBe(0);
    expect(warmth(110)).toBe(1);
  });
});
