"use client";

import { EmptyNote } from "@/components/empty-note";
import { Panel } from "@/components/panel";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { taskCategoryLabels } from "./task-categories";
import { TaskRow } from "./task-row";

export function TaskBoard() {
  const tasks = useVehicleStore((state) => state.tasks);

  if (tasks.length === 0) return <EmptyNote>Yapılacak iş yok.</EmptyNote>;

  return (
    <div className="gap-4 md:columns-2 xl:columns-3">
      <TaskPanel
        title="Sıradakiler"
        tasks={tasks.filter((task) => task.isNext && !task.done)}
      />
      {Object.entries(taskCategoryLabels).map(([category, label]) => (
        <TaskPanel
          key={category}
          title={label}
          tasks={tasks.filter((task) => task.category === category)}
        />
      ))}
    </div>
  );
}

function TaskPanel({ title, tasks }: { title: string; tasks: Task[] }) {
  if (tasks.length === 0) return null;

  const open = tasks.filter((task) => !task.done);
  const done = tasks.filter((task) => task.done);

  return (
    // The padding keeps the card ring from being clipped at column edges.
    <div className="break-inside-avoid p-px pb-4">
      <Panel
        title={title}
        action={<Badge variant="secondary">{open.length}</Badge>}
      >
        <ul>
          {[...open, ...done].map((task) => (
            <TaskRow key={task.id} task={task} />
          ))}
        </ul>
      </Panel>
    </div>
  );
}
