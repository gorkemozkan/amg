import type {
  Issue,
  ServiceRecord,
  Task,
  TaskStatus,
  Vehicle,
  VehicleData,
} from "./schema";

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
  return sortIssues(
    issues.map((issue) =>
      issue.id === id ? { ...issue, ...change(issue) } : issue,
    ),
  );
}

export function withIssue(issues: Issue[], issue: Issue): Issue[] {
  return sortIssues(upsertById(issues, issue));
}

/** Resolved issues go last, the rest are ordered by severity. */
function sortIssues(issues: Issue[]): Issue[] {
  const rank = ({ status, severity }: Issue) =>
    (status === "resolved" ? severityOrder.length : 0) +
    severityOrder.indexOf(severity);
  return [...issues].sort((a, b) => rank(a) - rank(b));
}

/** Where a task goes: before another one, or to the end of the column. */
export type TaskPlace = { status: TaskStatus; beforeId?: string };

/** The order of all tasks is also their order within each column. */
export function moveTask(
  tasks: Task[],
  id: string,
  { status, beforeId }: TaskPlace,
): Task[] {
  const task = tasks.find((candidate) => candidate.id === id);
  if (!task || beforeId === id) return tasks;
  const rest = removeById(tasks, id);
  const index = rest.findIndex((candidate) => candidate.id === beforeId);
  return rest.toSpliced(index === -1 ? rest.length : index, 0, {
    ...task,
    status,
  });
}

function advanceMileage(vehicle: Vehicle, record: ServiceRecord): Vehicle {
  const { mileage, date } = record;
  const current = vehicle.mileage?.km ?? 0;
  if (!mileage || mileage.approximate || mileage.km <= current) return vehicle;
  return { ...vehicle, mileage: { km: mileage.km, date } };
}
