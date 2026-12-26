import type { Issue, ServiceRecord, Vehicle, VehicleData } from "./schema";

const severityOrder: Issue["severity"][] = ["high", "medium", "low"];

export function upsertById<T extends { id: string }>(
  records: T[],
  record: T,
): T[] {
  const exists = records.some(({ id }) => id === record.id);
  return exists
    ? records.map((item) => (item.id === record.id ? record : item))
    : [record, ...records];
}

export function removeById<T extends { id: string }>(
  records: T[],
  id: string,
): T[] {
  return records.filter((record) => record.id !== id);
}

/** Saves the record, keeps the newest first and moves the mileage forward. */
export function withServiceRecord(
  data: VehicleData,
  record: ServiceRecord,
): Pick<VehicleData, "serviceRecords" | "vehicle"> {
  return {
    serviceRecords: upsertById(data.serviceRecords, record).sort((a, b) =>
      b.date.localeCompare(a.date),
    ),
    vehicle: advanceMileage(data.vehicle, record),
  };
}

/** Changes one issue as it is now, so edits made elsewhere are kept. */
export function changeIssue(
  issues: Issue[],
  id: string,
  change: (issue: Issue) => Partial<Issue>,
): Issue[] {
  return issues.map((issue) =>
    issue.id === id ? { ...issue, ...change(issue) } : issue,
  );
}

/** Resolved issues go last, the rest are ordered by severity. */
export function withIssue(issues: Issue[], issue: Issue): Issue[] {
  const rank = ({ status, severity }: Issue) =>
    (status === "resolved" ? severityOrder.length : 0) +
    severityOrder.indexOf(severity);
  return upsertById(issues, issue).sort((a, b) => rank(a) - rank(b));
}

function advanceMileage(vehicle: Vehicle, record: ServiceRecord): Vehicle {
  const { mileage, date } = record;
  const current = vehicle.mileage?.km ?? 0;
  if (!mileage || mileage.approximate || mileage.km <= current) return vehicle;
  return { ...vehicle, mileage: { km: mileage.km, date } };
}
