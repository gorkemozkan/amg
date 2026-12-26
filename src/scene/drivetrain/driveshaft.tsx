import { Spinning } from "../close-up/motion";
import { circlePoints } from "../core/along";
import { Extrusion } from "../core/extrusion";
import { polarOutline } from "../core/outlines";
import { Box, Cylinder, Ring } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { outputSpeed } from "./gearbox";
import { AXLE_Y, DIFFERENTIAL_NOSE_Z, GEARBOX_END_Z, SHAFT_Y } from "./layout";

const LENGTH = GEARBOX_END_Z - DIFFERENTIAL_NOSE_Z;
/** The shaft drops slightly towards the rear axle. */
const SLOPE = Math.atan2(SHAFT_Y - AXLE_Y, LENGTH);
const BEARING_Z = -0.68;

const flexDisc = polarOutline((angle) => 0.052 + 0.006 * Math.cos(angle * 6));
const flange = polarOutline((angle) => 0.034 + 0.02 * Math.cos(angle * 3));

export function Driveshaft() {
  const { gear } = useAssembly("drivetrain");
  return (
    <group position={[0, SHAFT_Y, GEARBOX_END_Z]} rotation={[-SLOPE, 0, 0]}>
      <Spinning ratio={outputSpeed(gear)}>
        <FlexJoint z={-0.02} />
        <Cylinder
          at={[0, 0, -0.35]}
          radius={0.03}
          length={0.6}
          axis="z"
          tone="steel"
        />
        <UniversalJoint z={BEARING_Z - 0.06} />
        <Cylinder
          at={[0, 0, (BEARING_Z - 0.09 - LENGTH + 0.05) / 2]}
          radius={0.03}
          length={LENGTH + BEARING_Z - 0.14}
          axis="z"
          tone="steel"
        />
        <FlexJoint z={0.025 - LENGTH} />
      </Spinning>
      <CentreBearing />
    </group>
  );
}

/** A rubber disc between two three-armed flanges, turned against each other. */
function FlexJoint({ z }: { z: number }) {
  return (
    <group position={[0, 0, z]}>
      <Extrusion outline={flexDisc} hole={0.018} depth={0.02} tone="rubber" />
      {[-1, 1].map((side) => (
        <group key={side} rotation={[0, 0, side > 0 ? 0 : Math.PI / 3]}>
          <Extrusion
            outline={flange}
            at={[0, 0, side * 0.015]}
            depth={0.009}
            tone="aluminium"
          />
          {circlePoints(3, 0.042).map(([x, y]) => (
            <Cylinder
              key={`${x}${y}`}
              at={[x, y, side * 0.021]}
              radius={0.008}
              length={0.01}
              axis="z"
              tone="chrome"
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function UniversalJoint({ z }: { z: number }) {
  return (
    <group position={[0, 0, z]}>
      <Cylinder
        at={[0, 0, 0]}
        radius={0.009}
        length={0.064}
        axis="x"
        tone="chrome"
      />
      <Cylinder at={[0, 0, 0]} radius={0.009} length={0.064} tone="chrome" />
      {[-0.026, 0.026].map((offset) => (
        <group key={offset}>
          <Box
            at={[offset, 0, 0.012]}
            size={[0.012, 0.026, 0.05]}
            tone="iron"
          />
          <Box
            at={[0, offset, -0.012]}
            size={[0.026, 0.012, 0.05]}
            tone="iron"
          />
        </group>
      ))}
    </group>
  );
}

function CentreBearing() {
  return (
    <group position={[0, 0, BEARING_Z]}>
      <Ring at={[0, 0, 0]} radius={0.034} thickness={0.007} tone="chrome" />
      <Ring at={[0, 0, 0]} radius={0.05} thickness={0.011} tone="rubber" />
      <Ring at={[0, 0, 0]} radius={0.063} thickness={0.004} tone="steel" />
      <Box at={[0, 0.066, 0]} size={[0.2, 0.012, 0.035]} tone="steel" />
    </group>
  );
}
