import { expect, it } from "vitest";
import { createExampleData } from "./example-data";
import { toSharedIssue } from "./shared-issue";

const data = createExampleData("en");
const [issue] = data.issues;
const [service] = data.serviceRecords;

it("adds services on the same parts to the timeline, newest first", () => {
  const related = { ...service, partIds: issue.partIds };
  const shared = toSharedIssue(
    { ...data, serviceRecords: [related, ...data.serviceRecords] },
    issue.id,
  );
  expect(shared?.timeline.map(({ kind, date }) => [kind, date])).toEqual([
    ["service", "2025-10-04"],
    ["event", "2025-09-28"],
    ["event", "2025-09"],
  ]);
});

it("leaves out the plate, VIN, workshops, amounts and invoices", () => {
  const records = data.serviceRecords.map((record) => ({
    ...record,
    partIds: issue.partIds,
  }));
  const shared = JSON.stringify(
    toSharedIssue({ ...data, serviceRecords: records }, issue.id),
  );
  expect(shared).toContain(service.title);
  for (const secret of [
    data.vehicle.plate,
    data.vehicle.vin,
    service.place,
    service.invoiceNumber,
    String(service.total),
    String(service.items[0].amount),
    data.issues[1].title,
  ]) {
    expect(shared).not.toContain(secret);
  }
});

it("shows nothing once the issue is deleted", () => {
  expect(toSharedIssue(data, "deleted")).toBeNull();
});
