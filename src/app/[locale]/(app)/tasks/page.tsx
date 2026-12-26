import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Page } from "@/components/layout/page";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";
import { TaskBoard } from "@/features/tasks/task-board";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("tasks") };
}

export default function TasksPage() {
  const t = useTranslations();
  return (
    <Page
      fullWidth
      title={t("nav.tasks")}
      action={<AddRecordButton kind="task" label={t("tasks.add")} />}
    >
      <TaskBoard />
    </Page>
  );
}
