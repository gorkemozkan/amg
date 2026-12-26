import { describe, expect, it } from "vitest";
import { itemizedTotal, spentByMonth, totalSpent } from "./costs";
import { createExampleData } from "./example-data";
import { getPartStatus } from "./part-status";
import { parts } from "./parts";
import { vehicleDataSchema } from "./schema";
import { createStarterData, hasRecords, isUntouched } from "./starter-data";

const exampleData = createExampleData("en");
const starterData = createStarterData("en");

describe("parts catalog", () => {
  it("has unique part ids", () => {
    expect(new Set(parts.map((part) => part.id)).size).toBe(parts.length);
  });
});

it("starts without records or details of a real car", () => {
  expect(vehicleDataSchema.parse(starterData)).toEqual(starterData);
  expect(hasRecords(starterData)).toBe(false);
  expect(starterData.vehicle).toMatchObject({ vin: "", plate: "" });
});

it("recognises starter data in any language until it changes", () => {
  expect(isUntouched(createStarterData("tr"))).toBe(true);
  expect(isUntouched(starterData)).toBe(true);
  expect(isUntouched(exampleData)).toBe(false);
});

describe("example data", () => {
  it("fits the schema", () => {
    expect(vehicleDataSchema.parse(exampleData)).toEqual(exampleData);
    expect(hasRecords(exampleData)).toBe(true);
  });

  it("has invoice lines that add up to the paid total", () => {
    const [brakes, oilChange, sparkPlugs] = exampleData.serviceRecords;
    expect(itemizedTotal(brakes)).toBe(brakes.total);
    expect(itemizedTotal(oilChange)).toBe(oilChange.total);
    expect(itemizedTotal(sparkPlugs)).toBeNull();
  });
});

describe("costs", () => {
  it("adds up the known totals", () => {
    expect(totalSpent(exampleData.serviceRecords)).toBe(15_300);
  });

  it("groups by month and skips records without a total", () => {
    expect(spentByMonth(exampleData.serviceRecords)).toEqual([
      { key: "2025-05", total: 5000 },
      { key: "2025-10", total: 10_300 },
    ]);
  });
});

describe("getPartStatus", () => {
  it.each([
    ["thermostat", "critical"],
    ["exhaust-pipes", "issue"],
    ["brake-calipers", "monitoring"],
    ["cabin-filter", "task"],
    ["front-brake-discs", "serviced"],
    ["wipers", "none"],
  ] as const)("marks %s as %s", (partId, status) => {
    expect(getPartStatus(partId, exampleData)).toBe(status);
  });
});
