import type { ReactNode } from "react";
import { Vector3 } from "three";
import { type Moment, Moving } from "../close-up/motion";
import type { Vec3 } from "../core/primitives";

const UP = new Vector3(0, 1, 0);
const start = new Vector3();
const direction = new Vector3();

type MovingBetweenProps = {
  from: (moment: Moment) => Vec3;
  to: (moment: Moment) => Vec3;
  /** Stretches children drawn at this length, as a spring does. */
  restLength?: number;
  children: ReactNode;
};

/** Keeps its children on the line between two points; local y runs along it. */
export function MovingBetween({
  from,
  to,
  restLength,
  children,
}: MovingBetweenProps) {
  return (
    <Moving
      pose={(group, moment) => {
        start.set(...from(moment));
        direction.set(...to(moment)).sub(start);
        const length = direction.length();
        group.position.copy(start);
        group.quaternion.setFromUnitVectors(UP, direction.normalize());
        if (restLength) group.scale.y = length / restLength;
      }}
    >
      {children}
    </Moving>
  );
}
