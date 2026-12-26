import { describe, expect, it } from "vitest";
import { explodeOffset, findAssembly, framedParts } from "./assemblies";
import { changeEngine, shaftRpm, startingCloseUps } from "./close-up";

const { engine, drivetrain, chassis } = startingCloseUps;

describe("changeEngine", () => {
  it("assembles and starts the engine to show a fluid", () => {
    const apart = changeEngine(engine, { explode: 0.8 });
    expect(changeEngine(apart, { path: "air" })).toMatchObject({
      explode: 0,
      isRunning: true,
      path: "air",
    });
  });

  it("stops showing the fluid when the engine is taken apart", () => {
    const flowing = changeEngine(engine, { path: "oil" });
    expect(changeEngine(flowing, { explode: 0.1 }).path).toBeNull();
  });

  it("forgets a cold start when another path is chosen", () => {
    const cold = changeEngine(engine, { path: "oil", coldStarts: 1 });
    expect(cold.coldStarts).toBe(1);
    expect(changeEngine(cold, { path: "oil" }).coldStarts).toBe(0);
  });
});

describe("shaftRpm", () => {
  it("slows the wheels down with the brake pedal", () => {
    const rolling = { ...chassis, isRunning: true, rpm: 20 };
    expect(shaftRpm(rolling)).toBe(20);
    expect(shaftRpm({ ...rolling, brake: 0.5 })).toBe(10);
    expect(shaftRpm({ ...rolling, brake: 1 })).toBe(0);
  });

  it("is zero in the car and while switched off", () => {
    expect(shaftRpm(null)).toBe(0);
    expect(shaftRpm(engine)).toBe(0);
  });
});

describe("explodeOffset", () => {
  it("leaves the block in place and moves the rest away from it", () => {
    const apart = { ...engine, explode: 1 };
    expect(explodeOffset("engine-block-housing", apart)).toEqual([0, 0, 0]);
    expect(explodeOffset("valve-cover", apart)[1]).toBeGreaterThan(
      explodeOffset("cylinder-head-housing", apart)[1],
    );
  });

  it("uses the offsets of the assembly on show", () => {
    const cooling = { ...startingCloseUps.cooling, explode: 1 };
    expect(explodeOffset("water-pump", cooling)).not.toEqual(
      explodeOffset("water-pump", { ...engine, explode: 1 }),
    );
  });
});

describe("findAssembly", () => {
  it("finds the assembly of a system or part", () => {
    expect(findAssembly({ systemId: "suspension" })).toBe("chassis");
    expect(findAssembly({ systemId: "cooling", partId: "radiator" })).toBe(
      "cooling",
    );
  });

  it("has none for the interior", () => {
    expect(findAssembly({ systemId: "interior" })).toBeUndefined();
  });
});

describe("framedParts", () => {
  it("moves to the rear axle in a bend", () => {
    expect(framedParts(drivetrain)).toContain("planetary-gears");
    expect(framedParts({ ...drivetrain, isTurning: true })).toEqual([
      "differential",
      "axle-shafts",
    ]);
  });
});
