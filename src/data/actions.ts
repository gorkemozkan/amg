import type {
  Issue,
  PriceNote,
  ServiceRecord,
  Task,
  Vehicle,
  VehicleData,
} from "./schema";
import {
  removeById,
  upsertById,
  withIssue,
  withServiceRecord,
} from "./updates";
import { useVehicleStore } from "./vehicle-store";

const { setState } = useVehicleStore;

type RecordCollection = "serviceRecords" | "issues" | "tasks" | "priceNotes";

export function saveServiceRecord(record: ServiceRecord) {
  setState((data) => withServiceRecord(data, record));
}

export function saveIssue(issue: Issue) {
  setState((data) => ({ issues: withIssue(data.issues, issue) }));
}

export function saveTask(task: Task) {
  setState((data) => ({ tasks: upsertById(data.tasks, task) }));
}

export function savePriceNote(note: PriceNote) {
  setState((data) => ({ priceNotes: upsertById(data.priceNotes, note) }));
}

export function saveVehicle(vehicle: Vehicle) {
  setState({ vehicle });
}

export function saveQualityRules(qualityRules: string[]) {
  setState({ qualityRules });
}

export function deleteRecord(collection: RecordCollection, id: string) {
  setState((data) => ({
    [collection]: removeById<{ id: string }>(data[collection], id),
  }));
}

/** Overwrites everything, used when restoring a backup. */
export function replaceVehicleData(data: VehicleData) {
  setState(data, true);
}
