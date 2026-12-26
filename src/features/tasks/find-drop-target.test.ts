import type { ClientRect, CollisionDetection } from "@dnd-kit/core";
import { describe, expect, it } from "vitest";
import { findDropTarget } from "./find-drop-target";

const box = (left: number, top: number, height: number): ClientRect => ({
  left,
  top,
  height,
  width: 200,
  right: left + 200,
  bottom: top + height,
});

const rects = new Map<string, ClientRect>([
  ["backlog", box(0, 0, 800)],
  ["next", box(220, 0, 800)],
  ["inProgress", box(440, 0, 800)],
  ["done", box(660, 0, 800)],
  ["first", box(220, 50, 60)],
  ["second", box(220, 120, 60)],
]);

function targetAt(x: number, y: number) {
  const [target] = findDropTarget({
    pointerCoordinates: { x, y },
    collisionRect: box(x - 100, y - 30, 60),
    droppableRects: rects,
    droppableContainers: [...rects.keys()].map((id) => ({ id })),
  } as unknown as Parameters<CollisionDetection>[0]);
  return target?.id;
}

describe("findDropTarget", () => {
  it("picks an empty column although cards of its neighbour are closer", () => {
    expect(targetAt(460, 80)).toBe("inProgress");
  });

  it("picks the closest card of a filled column", () => {
    expect(targetAt(300, 70)).toBe("first");
    expect(targetAt(300, 700)).toBe("second");
  });

  it("picks the nearest column between and beyond columns", () => {
    expect(targetAt(435, 300)).toBe("inProgress");
    expect(targetAt(2000, 300)).toBe("done");
  });
});
