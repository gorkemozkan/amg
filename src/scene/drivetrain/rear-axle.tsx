import { Spinning } from "../close-up/motion";
import { circlePoints, FacingX } from "../core/along";
import { Extrusion } from "../core/extrusion";
import { gearOutline } from "../core/outlines";
import { Box, Cylinder, Ring } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { AXLE_Z, WHEEL_Y } from "../models/layout";
import { outputSpeed, wheelSpeeds } from "./gearbox";
import { AXLE_Y } from "./layout";

const crownWheel = gearOutline(43, 0.082, 0.007);
const pinion = gearOutline(14, 0.0265, 0.006);
const sideGear = gearOutline(14, 0.019, 0.004);
const sides = [1, -1] as const;

export function Differential() {
  const { gear, isTurning } = useAssembly("drivetrain");
  const { average, left, right } = wheelSpeeds(gear, isTurning);
  return (
    <group position={[0, AXLE_Y, -AXLE_Z]}>
      <Spinning ratio={outputSpeed(gear)}>
        <Extrusion
          outline={pinion}
          at={[0, 0, 0.066]}
          depth={0.03}
          tone="brass"
        />
        <Cylinder
          at={[0, 0, 0.13]}
          radius={0.014}
          length={0.11}
          axis="z"
          tone="steel"
        />
      </Spinning>
      <Spinning ratio={average} axis="x">
        <FacingX x={0.038}>
          <Extrusion
            outline={crownWheel}
            hole={0.045}
            depth={0.014}
            tone="steel"
          />
        </FacingX>
        {[-0.038, 0.038].map((z) => (
          <Box key={z} at={[0, 0, z]} size={[0.076, 0.03, 0.007]} tone="iron" />
        ))}
        {/* These two only turn on their own axle while the wheels differ. */}
        {sides.map((side) => (
          <group key={side} rotation={[-Math.PI / 2, 0, 0]}>
            <group position={[0, 0, side * 0.021]}>
              <Spinning ratio={(side * (right - left)) / 2}>
                <Extrusion outline={sideGear} depth={0.009} tone="yellow" />
              </Spinning>
            </group>
          </group>
        ))}
        <Cylinder at={[0, 0, 0]} radius={0.005} length={0.07} tone="chrome" />
      </Spinning>
      {sides.map((side) => (
        <Spinning key={side} ratio={side > 0 ? left : right} axis="x">
          <FacingX x={side * 0.021}>
            <Extrusion outline={sideGear} depth={0.009} tone="blue" />
          </FacingX>
        </Spinning>
      ))}
      <Housing />
    </group>
  );
}

function Housing() {
  return (
    <>
      <Cylinder
        at={[0, 0, 0]}
        radius={0.102}
        length={0.15}
        axis="x"
        tone="housing"
      />
      <Cylinder
        at={[0, 0, 0.13]}
        radius={[0.034, 0.075]}
        length={0.1}
        axis="z"
        tone="housing"
      />
      {[-0.045, -0.015, 0.015, 0.045].map((y) => (
        <Box
          key={y}
          at={[0, y, -0.106]}
          size={[0.13, 0.008, 0.022]}
          tone="aluminium"
        />
      ))}
    </>
  );
}

const HALF_LENGTH = 0.55;
const SLOPE = Math.atan2(AXLE_Y - WHEEL_Y, HALF_LENGTH);
/** Folds of the rubber boot, from the joint towards the shaft. */
const boot = [0.044, 0.036, 0.04, 0.031, 0.034, 0.024];

export function AxleShafts() {
  const { gear, isTurning } = useAssembly("drivetrain");
  const { left, right } = wheelSpeeds(gear, isTurning);
  return sides.map((side) => (
    <group key={side} scale={[side, 1, 1]}>
      <group position={[0.1, AXLE_Y, -AXLE_Z]} rotation={[0, 0, -SLOPE]}>
        <Spinning ratio={side > 0 ? left : right} axis="x">
          <Cylinder
            at={[HALF_LENGTH / 2, 0, 0]}
            radius={0.0145}
            length={HALF_LENGTH}
            axis="x"
            tone="steel"
          />
          <Joint />
          <group position={[HALF_LENGTH, 0, 0]} scale={[-1, 1, 1]}>
            <Joint />
          </group>
        </Spinning>
      </group>
    </group>
  ));
}

function Joint() {
  return (
    <>
      <Cylinder
        at={[0, 0, 0]}
        radius={0.046}
        length={0.045}
        axis="x"
        tone="iron"
      />
      {circlePoints(6, 0.036).map(([y, z]) => (
        <Cylinder
          key={`${y}${z}`}
          at={[-0.026, y, z]}
          radius={0.0055}
          length={0.012}
          axis="x"
          tone="chrome"
        />
      ))}
      {boot.map((radius, index) => (
        <Ring
          key={radius}
          at={[0.03 + index * 0.012, 0, 0]}
          radius={radius - 0.006}
          thickness={0.0075}
          axis="x"
          tone="rubber"
        />
      ))}
      <Ring
        at={[0.105, 0, 0]}
        radius={0.018}
        thickness={0.0035}
        axis="x"
        tone="chrome"
      />
    </>
  );
}
