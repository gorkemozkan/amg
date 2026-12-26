import { create } from "zustand";
import type {
  Issue,
  PriceNote,
  ServiceRecord,
  Task,
  TaskStatus,
} from "@/data/schema";
import type { ServiceDraft } from "@/features/service/service-form";

export type RecordForm =
  | { kind: "service"; record?: ServiceRecord; draft?: ServiceDraft }
  | { kind: "issue"; record?: Issue }
  | { kind: "task"; record?: Task; status?: TaskStatus }
  | { kind: "price-note"; record?: PriceNote }
  | { kind: "quality-rules" }
  | { kind: "mileage" }
  | { kind: "vehicle" };

export const useRecordForm = create<{ form: RecordForm | null }>()(() => ({
  form: null,
}));

export function openRecordForm(form: RecordForm) {
  useRecordForm.setState({ form });
}

export function closeRecordForm() {
  useRecordForm.setState({ form: null });
}
