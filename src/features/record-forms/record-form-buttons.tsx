"use client";

import { Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openRecordForm, type RecordForm } from "./record-form-store";

export function AddRecordButton({
  kind,
  label,
}: {
  kind: "service" | "issue" | "task" | "price-note";
  label: string;
}) {
  return (
    <Button size="sm" onClick={() => openRecordForm({ kind })}>
      <Plus />
      {label}
    </Button>
  );
}

export function EditRecordButton({
  form,
  label,
}: {
  form: RecordForm;
  label: string;
}) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      title={label}
      className="text-muted-foreground"
      onClick={() => openRecordForm(form)}
    >
      <Pencil />
    </Button>
  );
}
