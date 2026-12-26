import { exhaustColors } from "../close-up/flow-colors";
import { FlowStream, TRAVEL_PER_RADIAN } from "../close-up/flow-stream";
import type { Vec3 } from "../core/primitives";
import { cylinders, valveLift } from "../engine/kinematics";
import { exhaustCollector, exhaustRunner } from "../engine/layout";
import { engineOrigin } from "../models/layout";
import {
  catalystFrom,
  catalystTo,
  frontPipe,
  rearPipe,
  tailPipe,
  throughMuffler,
} from "./layout";

const runners = cylinders.map(({ number, z, firesAt }) => ({
  number,
  firesAt,
  points: exhaustRunner(z),
}));

const [originX, originY, originZ] = engineOrigin;
const [x, y, z] = exhaustCollector;
const intoCatalyst: Vec3[] = [
  [originX + x, originY + y, originZ + z],
  catalystFrom,
  catalystTo,
];

/**
 * Drops per pulse. A cylinder fires every half turn, so a pulse is as long as
 * the gas travels in that time. The chambers even the pulses out.
 */
const loud = [1.8, 1.2, 0.5, 0.5];
const softened = [1.35, 1.1, 0.8, 0.8];
const calm = [1, 1, 1, 1];
const spacing = (TRAVEL_PER_RADIAN * Math.PI) / loud.length;

export function GasFlow() {
  return (
    <>
      <group position={engineOrigin}>
        {runners.map(({ number, firesAt, points }) => (
          <FlowStream
            key={number}
            points={points}
            color={exhaustColors.raw}
            spacing={spacing}
            strength={({ angle }) => valveLift(angle, firesAt, "exhaust")}
          />
        ))}
      </group>
      <FlowStream
        points={intoCatalyst}
        color={exhaustColors.raw}
        size={0.009}
        spacing={spacing}
        rhythm={loud}
      />
      <FlowStream
        points={frontPipe}
        color={exhaustColors.cleaned}
        size={0.009}
        spacing={spacing}
        rhythm={loud}
      />
      {[rearPipe, throughMuffler].map((points) => (
        <FlowStream
          key={points[0].join()}
          points={points}
          color={exhaustColors.cleaned}
          size={0.009}
          spacing={spacing}
          rhythm={softened}
        />
      ))}
      <FlowStream
        points={tailPipe}
        color={exhaustColors.cleaned}
        size={0.009}
        spacing={spacing}
        rhythm={calm}
      />
    </>
  );
}
