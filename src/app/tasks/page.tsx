import type { Metadata } from "next";
import { Page } from "@/components/layout/page";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";
import { TaskBoard } from "@/features/tasks/task-board";

export const metadata: Metadata = { title: "Yapılacaklar" };

export default function TasksPage() {
  return (
    <Page
      title="Yapılacaklar"
      action={<AddRecordButton kind="task" label="İş ekle" />}
    >
      <TaskBoard />
    </Page>
  );
}
