"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { saveTask } from "@/data/actions";
import { findPart, partPath } from "@/data/parts";
import type { Task } from "@/data/schema";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { openRecordForm } from "@/features/record-forms/record-form-store";
import { cn } from "@/lib/utils";

export function TaskRow({ task }: { task: Task }) {
  const t = useTranslations();
  const [firstPartId] = task.partIds;
  const part = firstPartId && findPart(firstPartId);

  const finish = () => {
    saveTask({ ...task, done: true });
    toast.success(t("tasks.finishedToast"), {
      description: task.title,
      action: {
        label: t("tasks.recordService"),
        onClick: () => recordAsService(task),
      },
      cancel: { label: t("tasks.undo"), onClick: () => reopenTask(task) },
    });
  };

  return (
    <li className="-mx-2 flex min-h-10 items-center gap-3 rounded-md px-2 text-sm transition-colors hover:bg-accent">
      <Checkbox
        checked={task.done}
        onCheckedChange={() => (task.done ? reopenTask(task) : finish())}
        aria-label={t("tasks.finished", { title: task.title })}
      />
      <span
        className={cn(
          "min-w-0 flex-1",
          task.done && "text-muted-foreground line-through",
        )}
      >
        {part ? (
          <Link href={partPath(part)} className="block py-2">
            {task.title}
          </Link>
        ) : (
          task.title
        )}
      </span>
      <EditRecordButton
        form={{ kind: "task", record: task }}
        label={t("common.editRecord", { title: task.title })}
      />
    </li>
  );
}

function reopenTask(task: Task) {
  saveTask({ ...task, done: false });
}

function recordAsService({ title, partIds }: Task) {
  openRecordForm({
    kind: "service",
    draft: { title, partIds, items: [{ name: title }] },
  });
}
