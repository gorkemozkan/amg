import { wrap } from "./kinematics";

type Point = { x: number; y: number };
export type Pulley = Point & { radius: number };
export type LoopPoint = Point & {
  /** Direction of travel, in radians. */
  heading: number;
};

type Span = { start: number; end: number };

export type Loop = {
  length: number;
  /** The straight stretch leaving each pulley, as distances along the loop. */
  spans: Span[];
  at: (distance: number) => LoopPoint;
};

/**
 * The path of a chain or belt around the outside of its pulleys. It runs
 * clockwise, so list the pulleys clockwise too. Distance 0 is where it leaves
 * the first pulley.
 */
export function createLoop(pulleys: readonly Pulley[]): Loop {
  const normals = pulleys.map((from, index) =>
    tangentNormal(from, next(pulleys, index)),
  );
  const pieces: { length: number; at: (distance: number) => LoopPoint }[] = [];
  const spans: Span[] = [];
  let length = 0;

  pulleys.forEach((from, index) => {
    const to = next(pulleys, index);
    const normal = normals[index];
    const [start, end] = [onPulley(from, normal), onPulley(to, normal)];
    const straight = Math.hypot(end.x - start.x, end.y - start.y);
    const heading = normal - Math.PI / 2;
    spans.push({ start: length, end: length + straight });
    pieces.push({
      length: straight,
      at: (distance) => ({
        x: start.x + Math.cos(heading) * distance,
        y: start.y + Math.sin(heading) * distance,
        heading,
      }),
    });

    const turn = positiveAngle(normal - next(normals, index));
    pieces.push({
      length: turn * to.radius,
      at: (distance) => {
        const angle = normal - distance / to.radius;
        return { ...onPulley(to, angle), heading: angle - Math.PI / 2 };
      },
    });
    length += straight + turn * to.radius;
  });

  return {
    length,
    spans,
    at(distance) {
      let rest = wrap(distance, length);
      for (const piece of pieces) {
        if (rest <= piece.length) return piece.at(rest);
        rest -= piece.length;
      }
      return pieces[0].at(0);
    },
  };
}

/** Outward angle at which a straight stretch touches both pulleys. */
function tangentNormal(from: Pulley, to: Pulley): number {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const lean = Math.acos((from.radius - to.radius) / Math.hypot(dx, dy));
  return Math.atan2(dy, dx) + lean;
}

function onPulley({ x, y, radius }: Pulley, angle: number): Point {
  return { x: x + Math.cos(angle) * radius, y: y + Math.sin(angle) * radius };
}

function next<Item>(items: readonly Item[], index: number): Item {
  return items[(index + 1) % items.length];
}

function positiveAngle(angle: number): number {
  return wrap(angle, Math.PI * 2);
}
