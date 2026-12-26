import { Along } from "../core/along";
import { Extrusion } from "../core/extrusion";
import { gearOutline } from "../core/outlines";
import { Box, Cylinder, Ring, type Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import {
  RACK_END_X,
  RACK_STROKE,
  RACK_Y,
  RACK_Z,
  steeringArm,
} from "./linkage";
import { MovingBetween } from "./moving-between";
import { type Corner, corners } from "./road";
import { useCarrierPoint } from "./wheel-corner";

const frontCorners = corners.filter(({ axle }) => axle === "front");

const PINION_X = 0.14;
const PINION_RADIUS = 0.011;
const pinion = gearOutline(9, PINION_RADIUS, 0.005);
const rackTeeth = Array.from(
  { length: 24 },
  (_, index) => (index - 11.5) * 0.0077,
);

const lowerJoint: Vec3 = [0.24, 0.42, 1.36];
const upperJoint: Vec3 = [0.36, 0.72, 0.78];

export function SteeringRack() {
  const { steer } = useAssembly("chassis");
  const slide = steer * RACK_STROKE;
  const turned = slide / PINION_RADIUS;
  return (
    <>
      <Cylinder
        at={[0, RACK_Y, RACK_Z]}
        radius={0.027}
        length={0.56}
        axis="x"
        tone="housing"
      />
      <group position={[slide, RACK_Y, RACK_Z]}>
        <Cylinder
          at={[0, 0, 0]}
          radius={0.012}
          length={RACK_END_X * 2}
          axis="x"
          tone="chrome"
        />
        {rackTeeth.map((x) => (
          <Box
            key={x}
            at={[PINION_X + x, 0.011, 0]}
            size={[0.004, 0.005, 0.018]}
            radius={0.0008}
            tone="steel"
          />
        ))}
      </group>
      <group
        position={[PINION_X, RACK_Y + 0.025, RACK_Z]}
        rotation={[0, 0, -turned]}
      >
        <Extrusion outline={pinion} depth={0.03} tone="brass" />
      </group>
      <Along from={[PINION_X, RACK_Y + 0.02, RACK_Z]} to={lowerJoint}>
        <Cylinder
          at={[0, 0.05, 0]}
          radius={0.024}
          length={0.07}
          tone="aluminium"
        />
        <group rotation={[0, turned, 0]}>
          <Cylinder
            at={[0, 0.15, 0]}
            radius={0.009}
            length={0.17}
            tone="steel"
          />
          <Joint y={0.245} />
        </group>
      </Along>
      <Along from={lowerJoint} to={upperJoint}>
        <group rotation={[0, turned, 0]}>
          <Cylinder
            at={[0, 0.33, 0]}
            radius={0.01}
            length={0.64}
            tone="steel"
          />
          <Joint y={0.02} />
        </group>
      </Along>
      {frontCorners.map((corner) => (
        <TieRod key={corner.side} corner={corner} slide={slide} />
      ))}
    </>
  );
}

function Joint({ y }: { y: number }) {
  return (
    <>
      <Box at={[0, y, 0]} size={[0.034, 0.02, 0.014]} tone="iron" />
      <Box at={[0, y + 0.016, 0]} size={[0.014, 0.02, 0.034]} tone="iron" />
    </>
  );
}

function TieRod({ corner, slide }: { corner: Corner; slide: number }) {
  const inner: Vec3 = [corner.side * RACK_END_X + slide, RACK_Y, RACK_Z];
  // The boot folds up or stretches between the casing and the sliding rack.
  const casingEnd = corner.side * 0.28;
  return (
    <>
      {[0, 0.2, 0.4, 0.6, 0.8, 1].map((share) => (
        <Ring
          key={share}
          at={[casingEnd + (inner[0] - casingEnd) * share, RACK_Y, RACK_Z]}
          radius={0.024 - share * 0.008}
          thickness={0.007}
          axis="x"
          tone="rubber"
        />
      ))}
      <MovingBetween
        from={() => inner}
        to={useCarrierPoint(corner)(steeringArm)}
      >
        <Cylinder
          at={[0, 0.145, 0]}
          radius={0.0085}
          length={0.29}
          tone="steel"
        />
        <Cylinder
          at={[0, 0.235, 0]}
          radius={0.013}
          length={0.03}
          tone="chrome"
        />
        <Cylinder
          at={[0, 0.292, 0]}
          radius={0.016}
          length={0.03}
          axis="z"
          tone="rubber"
        />
      </MovingBetween>
    </>
  );
}
