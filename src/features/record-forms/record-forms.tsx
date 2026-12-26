"use client";

import { PriceNoteForm } from "@/features/costs/price-note-form";
import { QualityRulesForm } from "@/features/costs/quality-rules-form";
import { IssueForm } from "@/features/issues/issue-form";
import { ServiceForm } from "@/features/service/service-form";
import { TaskForm } from "@/features/tasks/task-form";
import { MileageForm } from "@/features/vehicle/mileage-form";
import { VehicleForm } from "@/features/vehicle/vehicle-form";
import { closeRecordForm, useRecordForm } from "./record-form-store";

/** Mounted once in the layout, so any page can open any form. */
export function RecordForms() {
  const form = useRecordForm((state) => state.form);
  const onClose = closeRecordForm;

  switch (form?.kind) {
    case "service":
      return (
        <ServiceForm
          record={form.record}
          draft={form.draft}
          onClose={onClose}
        />
      );
    case "issue":
      return <IssueForm issue={form.record} onClose={onClose} />;
    case "task":
      return (
        <TaskForm task={form.record} status={form.status} onClose={onClose} />
      );
    case "price-note":
      return <PriceNoteForm note={form.record} onClose={onClose} />;
    case "quality-rules":
      return <QualityRulesForm onClose={onClose} />;
    case "mileage":
      return <MileageForm onClose={onClose} />;
    case "vehicle":
      return <VehicleForm onClose={onClose} />;
    default:
      return null;
  }
}
