"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { saveTask } from "@/data/actions";
import { findPart, partPath } from "@/data/parts";
import type { Task } from "@/data/schema";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { openRecordForm } from "@/features/record-forms/record-form-store";
import { cn } from "@/lib/utils";

export function TaskRow({ task }: { task: Task }) {
  const [firstPartId] = task.partIds;
  const part = firstPartId && findPart(firstPartId);

  return (
    <li className="-mx-2 flex min-h-10 items-center gap-3 rounded-md px-2 text-sm transition-colors hover:bg-accent">
      <Checkbox
        checked={task.done}
        onCheckedChange={() =>
          task.done ? reopenTask(task) : finishTask(task)
        }
        aria-label={`Tamamlandı: ${task.title}`}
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
        label={`Düzenle: ${task.title}`}
      />
    </li>
  );
}

function finishTask(task: Task) {
  saveTask({ ...task, done: true });
  toast.success("İş tamamlandı", {
    description: task.title,
    action: { label: "Servise ekle", onClick: () => recordAsService(task) },
    cancel: { label: "Geri al", onClick: () => reopenTask(task) },
  });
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
