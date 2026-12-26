import { updateRecords } from "./account/account";
import type {
  Issue,
  PriceNote,
  ServiceRecord,
  Task,
  Vehicle,
  VehicleData,
} from "./schema";
import {
  changeIssue,
  moveTask,
  removeById,
  type TaskPlace,
  upsertById,
  withIssue,
  withServiceRecord,
} from "./updates";

type RecordCollection = "serviceRecords" | "issues" | "tasks" | "priceNotes";

export function saveServiceRecord(record: ServiceRecord) {
  updateRecords((data) => withServiceRecord(data, record));
}

export function saveIssue(issue: Issue) {
  updateRecords((data) => ({ issues: withIssue(data.issues, issue) }));
}

export function updateIssue(
  id: string,
  change: (issue: Issue) => Partial<Issue>,
) {
  updateRecords((data) => ({ issues: changeIssue(data.issues, id, change) }));
}

export function saveTask(task: Task) {
  updateRecords((data) => ({ tasks: upsertById(data.tasks, task) }));
}

export function placeTask(id: string, place: TaskPlace) {
  updateRecords((data) => ({ tasks: moveTask(data.tasks, id, place) }));
}

export function savePriceNote(note: PriceNote) {
  updateRecords((data) => ({ priceNotes: upsertById(data.priceNotes, note) }));
}

export function saveVehicle(vehicle: Vehicle) {
  updateRecords(() => ({ vehicle }));
}

export function saveQualityRules(qualityRules: string[]) {
  updateRecords(() => ({ qualityRules }));
}

export function deleteRecord(collection: RecordCollection, id: string) {
  updateRecords((data) => ({
    [collection]: removeById<{ id: string }>(data[collection], id),
  }));
}

/** Overwrites everything, used when restoring a backup. */
export function replaceVehicleData(data: VehicleData) {
  updateRecords(() => data);
}
