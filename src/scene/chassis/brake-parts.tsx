import type { ReactNode } from "react";
import { circlePoints, FacingX } from "../core/along";
import { Extrusion } from "../core/extrusion";
import { gearOutline, polarOutline } from "../core/outlines";
import { Box, Cylinder, Tube, type Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { type Corner, corners } from "./road";
import { WheelCorner } from "./wheel-corner";

/** Middle of the disc, seen from the wheel's centre. */
export const DISC_X = -0.065;
export const PAD_Z = -0.112;
/** Half the thickness: vented discs in front, solid ones behind. */
const halfDisc = { front: 0.014, rear: 0.0055 };
/** Air between pad and disc when the pedal is released; shown enlarged. */
const PAD_GAP = 0.005;

const face = polarOutline(() => 0.147);
const coolingVanes = gearOutline(38, 0.107, 0.058);

const cornersOf = (axle: Corner["axle"]) =>
  corners.filter((corner) => corner.axle === axle);

/** The caliper sits behind the front axle and in front of the rear axle. */
function CaliperSide({
  axle,
  children,
}: {
  axle: Corner["axle"];
  children: ReactNode;
}) {
  return (
    <group position={[DISC_X, 0, 0]} scale={[1, 1, axle === "front" ? 1 : -1]}>
      {children}
    </group>
  );
}

export function FrontBrakeDiscs() {
  return cornersOf("front").map((corner) => (
    <WheelCorner key={corner.side} corner={corner} isRolling pull={0.3}>
      <FacingX x={DISC_X}>
        {[-0.0105, 0.0105].map((z) => (
          <Extrusion
            key={z}
            outline={face}
            hole={0.076}
            at={[0, 0, z]}
            depth={0.007}
            tone="steel"
          />
        ))}
        <Extrusion
          outline={coolingVanes}
          hole={0.07}
          depth={0.014}
          tone="iron"
        />
      </FacingX>
      <Hub />
    </WheelCorner>
  ));
}

export function RearBrakeDiscs() {
  return cornersOf("rear").map((corner) => (
    <WheelCorner key={corner.side} corner={corner} isRolling pull={0.3}>
      <FacingX x={DISC_X}>
        <Extrusion outline={face} hole={0.076} depth={0.011} tone="steel" />
      </FacingX>
      <Hub />
    </WheelCorner>
  ));
}

function Hub() {
  return (
    <>
      <Cylinder
        at={[DISC_X + 0.02, 0, 0]}
        radius={0.078}
        length={0.04}
        axis="x"
        open
        tone="iron"
      />
      <Cylinder
        at={[DISC_X + 0.04, 0, 0]}
        radius={0.078}
        length={0.006}
        axis="x"
        tone="iron"
      />
      <Cylinder
        at={[DISC_X + 0.045, 0, 0]}
        radius={0.032}
        length={0.024}
        axis="x"
        tone="steel"
      />
      {circlePoints(5, 0.052).map(([y, z]) => (
        <Cylinder
          key={`${y}${z}`}
          at={[DISC_X + 0.044, y, z]}
          radius={0.007}
          length={0.006}
          axis="x"
          tone="rubber"
        />
      ))}
    </>
  );
}

export function BrakePads() {
  const { brake } = useAssembly("chassis");
  return corners.map((corner) => {
    const offset = halfDisc[corner.axle] + (1 - brake) * PAD_GAP;
    return (
      <WheelCorner key={corner.axle + corner.side} corner={corner} pull={0.44}>
        <CaliperSide axle={corner.axle}>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * offset, 0, PAD_Z]}>
              {[-0.027, 0.027].map((y) => (
                <Box
                  key={y}
                  at={[side * 0.005, y, 0]}
                  size={[0.01, 0.05, 0.052]}
                  radius={0.002}
                  tone="brass"
                />
              ))}
              <Box
                at={[side * 0.0125, 0, 0]}
                size={[0.005, 0.124, 0.058]}
                radius={0.002}
                tone="steel"
              />
            </group>
          ))}
        </CaliperSide>
      </WheelCorner>
    );
  });
}

const hose: Vec3[] = [
  [-0.085, 0.03, PAD_Z],
  [-0.12, 0.05, PAD_Z],
  [-0.15, 0.12, PAD_Z + 0.02],
  [-0.17, 0.2, PAD_Z + 0.03],
];

/** A floating caliper: one piston inside, fingers reaching around the disc. */
export function BrakeCalipers() {
  const { brake } = useAssembly("chassis");
  return corners.map((corner) => {
    const width = corner.axle === "front" ? 1 : 0.82;
    const inner = halfDisc[corner.axle] + 0.02;
    const pistonOut = brake * PAD_GAP;
    return (
      <WheelCorner key={corner.axle + corner.side} corner={corner} pull={0.62}>
        <CaliperSide axle={corner.axle}>
          <Box
            at={[-inner - 0.034, 0, PAD_Z]}
            size={[0.05, 0.11 * width, 0.074 * width]}
            radius={0.012}
            tone="caliper"
          />
          <Cylinder
            at={[-inner - 0.006 + pistonOut, 0, PAD_Z]}
            radius={0.027 * width}
            length={0.022}
            axis="x"
            tone="chrome"
          />
          <Box
            at={[-0.006, 0, PAD_Z - 0.048]}
            size={[inner * 2 + 0.05, 0.12 * width, 0.02]}
            radius={0.006}
            tone="caliper"
          />
          {[-0.032, 0.032].map((y) => (
            <Box
              key={y}
              at={[inner + 0.01, y * width, PAD_Z - 0.008]}
              size={[0.018, 0.046 * width, 0.078]}
              radius={0.005}
              tone="caliper"
            />
          ))}
          {[-0.076, 0.076].map((y) => (
            <group key={y}>
              <Cylinder
                at={[-inner - 0.02, y, PAD_Z]}
                radius={0.007}
                length={0.05}
                axis="x"
                tone="chrome"
              />
              <Box
                at={[-inner + 0.004, y, PAD_Z + 0.004]}
                size={[0.014, 0.026, 0.06]}
                tone="iron"
              />
            </group>
          ))}
          <Cylinder
            at={[-inner - 0.04, 0.062 * width, PAD_Z]}
            radius={0.005}
            length={0.02}
            tone="brass"
          />
          <Tube points={hose} radius={0.006} tone="rubber" />
        </CaliperSide>
      </WheelCorner>
    );
  });
}

const sensorWire: Vec3[] = [
  [-0.03, 0.045, PAD_Z],
  [-0.07, 0.09, PAD_Z + 0.02],
  [-0.12, 0.14, PAD_Z + 0.03],
  [-0.15, 0.19, PAD_Z + 0.05],
];

/** One sensor per axle, in an inner pad on the left. */
export function BrakeWearSensors() {
  return corners
    .filter(({ side }) => side === 1)
    .map((corner) => (
      <WheelCorner key={corner.axle} corner={corner} pull={0.44}>
        <CaliperSide axle={corner.axle}>
          <Box
            at={[-halfDisc[corner.axle] - 0.013, 0.045, PAD_Z]}
            size={[0.012, 0.012, 0.018]}
            tone="yellow"
          />
          <Tube points={sensorWire} radius={0.0035} tone="yellow" />
          <Box at={sensorWire[3]} size={[0.02, 0.03, 0.016]} tone="plastic" />
        </CaliperSide>
      </WheelCorner>
    ));
}
