import { describe, expect, it } from "vitest";
import { parseBackup, serializeBackup } from "./backup";
import { createExampleData } from "./example-data";
import { type Issue, type ServiceRecord, vehicleDataSchema } from "./schema";
import { createStarterData } from "./starter-data";
import { moveTask, removeById, withIssue, withServiceRecord } from "./updates";

const exampleData = createExampleData("en");
const starterData = createStarterData("en");
const record: ServiceRecord = {
  ...exampleData.serviceRecords[0],
  id: "new",
  date: "2025-12-20",
  mileage: { km: 190_000, approximate: false },
};

describe("withServiceRecord", () => {
  it("adds the record, newest first, and moves the mileage forward", () => {
    const { serviceRecords, vehicle } = withServiceRecord(exampleData, record);
    expect(serviceRecords).toHaveLength(exampleData.serviceRecords.length + 1);
    expect(serviceRecords[0]).toEqual(record);
    expect(vehicle.mileage).toEqual({ km: 190_000, date: "2025-12-20" });
  });

  it("replaces an existing record", () => {
    const edited = { ...exampleData.serviceRecords[2], title: "Edited" };
    const { serviceRecords } = withServiceRecord(exampleData, edited);
    expect(serviceRecords).toHaveLength(exampleData.serviceRecords.length);
    expect(serviceRecords[2]).toEqual(edited);
  });

  it.each([
    ["lower", { km: 100_000, approximate: false }],
    ["approximate", { km: 250_000, approximate: true }],
    ["unknown", null],
  ])("keeps the mileage when the new one is %s", (_case, mileage) => {
    const { vehicle } = withServiceRecord(exampleData, { ...record, mileage });
    expect(vehicle.mileage).toEqual(exampleData.vehicle.mileage);
  });
});

it("takes the first mileage of a new car", () => {
  const { vehicle } = withServiceRecord(starterData, record);
  expect(vehicle.mileage).toEqual({ km: 190_000, date: "2025-12-20" });
});

describe("withIssue", () => {
  it("orders by severity and moves resolved issues to the end", () => {
    const resolved: Issue = { ...exampleData.issues[0], status: "resolved" };
    const issues = withIssue(exampleData.issues, resolved);
    expect(issues.at(-1)).toEqual(resolved);
    expect(issues[0].severity).toBe("medium");
  });
});

it("removes a record by id", () => {
  const [first, ...rest] = exampleData.tasks;
  expect(removeById(exampleData.tasks, first.id)).toEqual(rest);
});

describe("moveTask", () => {
  const [first, second, third] = exampleData.tasks;

  it("places a task before another one", () => {
    const place = { status: second.status, beforeId: second.id };
    const tasks = moveTask(exampleData.tasks, third.id, place);
    expect(tasks.slice(0, 3)).toEqual([
      first,
      { ...third, status: second.status },
      second,
    ]);
  });

  it("places it last without a neighbour", () => {
    const tasks = moveTask(exampleData.tasks, first.id, { status: "done" });
    expect(tasks).toHaveLength(exampleData.tasks.length);
    expect(tasks.at(-1)).toEqual({ ...first, status: "done" });
  });

  it("ignores a task that was deleted meanwhile", () => {
    expect(moveTask(exampleData.tasks, "gone", { status: "done" })).toBe(
      exampleData.tasks,
    );
  });
});

it.each([
  [{ isNext: false, done: false }, "backlog"],
  [{ isNext: true, done: false }, "next"],
  [{ isNext: true, done: true }, "done"],
])("reads tasks saved before 1.3: %j", (flags, status) => {
  const { status: _, ...task } = exampleData.tasks[0];
  const old = { ...exampleData, tasks: [{ ...task, ...flags }] };
  expect(vehicleDataSchema.parse(old).tasks).toEqual([{ ...task, status }]);
});

describe("backup", () => {
  const exportedAt = new Date("2026-12-26T10:00:00Z");

  it("restores exactly what was saved", () => {
    const backup = parseBackup(serializeBackup(exampleData, exportedAt));
    expect(backup?.data).toEqual(exampleData);
  });

  it.each([
    "",
    "not json",
    "{}",
    '{"version":1,"data":{}}',
  ])("rejects %j", (text) => {
    expect(parseBackup(text)).toBeNull();
  });
});
