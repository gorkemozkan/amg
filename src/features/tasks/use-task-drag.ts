import {
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useState } from "react";
import { type Task, type TaskStatus, taskStatuses } from "@/data/schema";
import { moveTask, type TaskPlace } from "@/data/updates";
import { useMoveTask } from "./use-move-task";

/** Dragging on the board. The records change only when the task is dropped. */
export function useTaskDrag(tasks: Task[]) {
  const saveMove = useMoveTask();
  /** The board as it looks while a task is held over another column. */
  const [preview, setPreview] = useState<Task[]>();
  const [activeId, setActiveId] = useState<string>();
  const shown = preview ?? tasks;

  const sensors = useSensors(
    // A short distance or a long press, so clicks and scrolling still work.
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 220, tolerance: 8 },
    }),
  );

  const stop = () => {
    setActiveId(undefined);
    setPreview(undefined);
  };

  const onDragStart = ({ active }: DragStartEvent) =>
    setActiveId(String(active.id));

  const onDragOver = ({ active, over }: DragOverEvent) => {
    const id = String(active.id);
    const place = over && placeOver(shown, String(over.id));
    const current = shown.find((task) => task.id === id);
    if (place && place.status !== current?.status) {
      setPreview(moveTask(shown, id, place));
    }
  };

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    stop();
    const id = String(active.id);
    const task = tasks.find((candidate) => candidate.id === id);
    if (!task || !over) return;
    saveMove(task, placeAfterDrop(shown, id, String(over.id)));
  };

  return {
    shown,
    activeTask: shown.find((task) => task.id === activeId),
    handlers: {
      sensors,
      onDragStart,
      onDragOver,
      onDragEnd,
      onDragCancel: stop,
    },
  };
}

/** What the pointer is over is either a column or a task in one. */
function placeOver(tasks: Task[], overId: string): TaskPlace | undefined {
  const status = taskStatuses.find((candidate) => candidate === overId);
  if (status) return { status };
  const task = tasks.find(({ id }) => id === overId);
  return task && { status: task.status, beforeId: task.id };
}

/** Dropping on a task further down the same column puts it below that task. */
export function placeAfterDrop(
  tasks: Task[],
  id: string,
  overId: string,
): TaskPlace {
  const { status } = tasks.find((task) => task.id === id) as Task;
  const column = columnOf(tasks, status).map((task) => task.id);
  const from = column.indexOf(id);
  const over = column.indexOf(overId);
  const next = over > from ? over + 1 : over;
  // Over itself or the column, it stays where the preview shows it.
  return {
    status,
    beforeId: column[over === from || over < 0 ? from + 1 : next],
  };
}

export function columnOf(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}
