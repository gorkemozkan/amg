import {
  type ClientRect,
  type CollisionDetection,
  closestCenter,
} from "@dnd-kit/core";
import { taskStatuses } from "@/data/schema";

/**
 * The column nearest to the pointer, then the closest card in it. Comparing all
 * cards and columns at once would favour cards over a tall, empty column.
 */
export const findDropTarget: CollisionDetection = (args) => {
  const { droppableContainers, droppableRects, pointerCoordinates } = args;
  if (!pointerCoordinates) return closestCenter(args);

  const { x } = pointerCoordinates;
  const [column] = taskStatuses
    .flatMap((status) => {
      const rect = droppableRects.get(status);
      return rect ? [{ status, rect, distance: distanceTo(rect, x) }] : [];
    })
    .sort((a, b) => a.distance - b.distance);
  if (!column) return [];

  const cards = droppableContainers.filter(({ id }) => {
    const rect = droppableRects.get(id);
    return rect && id !== column.status && isInside(rect, column.rect);
  });
  const closest = closestCenter({ ...args, droppableContainers: cards });
  return closest.length > 0 ? closest : [{ id: column.status }];
};

/** How far a horizontal position is from a box, zero inside it. */
function distanceTo({ left, right }: ClientRect, x: number): number {
  return Math.max(left - x, x - right, 0);
}

function isInside(card: ClientRect, column: ClientRect): boolean {
  const middle = card.left + card.width / 2;
  return middle >= column.left && middle <= column.right;
}
