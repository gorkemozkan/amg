import { Moving, Spinning } from "../close-up/motion";
import { circlePoints } from "../core/along";
import { Extrusion } from "../core/extrusion";
import { gearOutline, type Outline, polarOutline } from "../core/outlines";
import { Box, Cylinder, Ring } from "../core/primitives";
import {
  CRANK_THROW,
  crankPin,
  cylinders,
  pistonHeight,
  ROD_LENGTH,
  rodTilt,
} from "./kinematics";
import { BELT_Z, crankPulley } from "./layout";

const journalsZ = [0.18, 0.09, 0, -0.09, -0.18];

/** Seen from the front: round at the pin, a wide counterweight opposite it. */
const crankWeb: Outline = [
  [-0.024, CRANK_THROW + 0.012],
  [-0.012, CRANK_THROW + 0.025],
  [0.012, CRANK_THROW + 0.025],
  [0.024, CRANK_THROW + 0.012],
  [0.033, -0.008],
  [0.058, -0.024],
  [0.047, -0.05],
  [0.02, -0.066],
  [-0.02, -0.066],
  [-0.047, -0.05],
  [-0.058, -0.024],
  [-0.033, -0.008],
];
const ringGear = gearOutline(90, 0.139, 0.005);
const pulleyRibs = [-0.009, -0.003, 0.003, 0.009];
const lighteningHoles = polarOutline(
  (angle) => 0.05 + 0.006 * Math.cos(angle * 5),
);

export function Crankshaft() {
  return (
    <Spinning ratio={1}>
      {journalsZ.map((z) => (
        <Cylinder
          key={z}
          at={[0, 0, z]}
          radius={0.026}
          length={Math.abs(z) === 0.18 ? 0.05 : 0.026}
          axis="z"
          tone="chrome"
        />
      ))}
      {cylinders.map(({ number, z, firesAt }) => (
        <group key={number} rotation={[0, 0, firesAt]}>
          <Cylinder
            at={[0, CRANK_THROW, z]}
            radius={0.022}
            length={0.04}
            axis="z"
            tone="chrome"
          />
          {[-0.026, 0.026].map((offset) => (
            <Extrusion
              key={offset}
              outline={crankWeb}
              at={[0, 0, z + offset]}
              depth={0.013}
              tone="iron"
            />
          ))}
        </group>
      ))}
      <Flywheel />
      <Pulley />
    </Spinning>
  );
}

function Flywheel() {
  return (
    <>
      <Extrusion
        outline={ringGear}
        at={[0, 0, -0.232]}
        depth={0.012}
        tone="steel"
      />
      <Cylinder
        at={[0, 0, -0.242]}
        radius={0.128}
        length={0.014}
        axis="z"
        tone="iron"
      />
      {circlePoints(8, 0.04).map(([x, y]) => (
        <Cylinder
          key={`${x}${y}`}
          at={[x, y, -0.252]}
          radius={0.007}
          length={0.008}
          axis="z"
          tone="chrome"
        />
      ))}
    </>
  );
}

function Pulley() {
  return (
    <>
      <Cylinder
        at={[0, 0, 0.255]}
        radius={0.018}
        length={0.09}
        axis="z"
        tone="steel"
      />
      <Cylinder
        at={[0, 0, BELT_Z]}
        radius={crankPulley.radius - 0.003}
        length={0.026}
        axis="z"
        tone="iron"
      />
      {pulleyRibs.map((offset) => (
        <Ring
          key={offset}
          at={[0, 0, BELT_Z + offset]}
          radius={crankPulley.radius - 0.003}
          thickness={0.0018}
          tone="steel"
        />
      ))}
      <Extrusion
        outline={lighteningHoles}
        at={[0, 0, BELT_Z + 0.014]}
        depth={0.004}
        hole={0.02}
        tone="aluminium"
      />
      <Cylinder
        at={[0, 0, BELT_Z + 0.018]}
        radius={0.013}
        length={0.014}
        axis="z"
        tone="chrome"
      />
    </>
  );
}

export function Pistons() {
  return cylinders.map(({ number, z, firesAt }) => (
    <Moving
      key={number}
      pose={(group, { angle: crankAngle }) => {
        group.position.set(0, pistonHeight(crankAngle, firesAt), z);
      }}
    >
      <Cylinder
        at={[0, 0.021, 0]}
        radius={0.0402}
        length={0.026}
        tone="aluminium"
      />
      <Cylinder at={[0, 0.0345, 0]} radius={0.03} length={0.002} tone="steel" />
      {[0.028, 0.0215, 0.015].map((y) => (
        <Ring
          key={y}
          at={[0, y, 0]}
          radius={0.0402}
          thickness={0.0011}
          axis="y"
          tone="iron"
        />
      ))}
      {[-1, 1].map((side) => (
        <Box
          key={side}
          at={[side * 0.034, -0.006, 0]}
          size={[0.01, 0.032, 0.042]}
          radius={0.004}
          tone="aluminium"
        />
      ))}
      <Cylinder
        at={[0, 0, 0]}
        radius={0.0095}
        length={0.066}
        axis="z"
        tone="chrome"
      />
    </Moving>
  ));
}

/** The rod's tapered beam, from the crank pin upwards. */
const rodBeam: Outline = [
  [-0.013, 0.024],
  [0.013, 0.024],
  [0.008, ROD_LENGTH - 0.014],
  [-0.008, ROD_LENGTH - 0.014],
];

export function ConnectingRods() {
  return cylinders.map(({ number, z, firesAt }) => (
    <Moving
      key={number}
      pose={(group, { angle: crankAngle }) => {
        const pin = crankPin(crankAngle, firesAt);
        group.position.set(pin.x, pin.y, z);
        group.rotation.z = rodTilt(crankAngle, firesAt);
      }}
    >
      <Extrusion outline={rodBeam} depth={0.006} tone="steel" />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Box
            at={[side * 0.0095, ROD_LENGTH / 2, 0]}
            size={[0.004, ROD_LENGTH - 0.05, 0.015]}
            rotation={[0, 0, side * 0.04]}
            tone="steel"
          />
          <Cylinder
            at={[side * 0.029, 0, 0]}
            radius={0.0045}
            length={0.04}
            tone="chrome"
          />
        </group>
      ))}
      <Ring at={[0, 0, 0]} radius={0.027} thickness={0.007} tone="steel" />
      <Ring
        at={[0, ROD_LENGTH, 0]}
        radius={0.0145}
        thickness={0.005}
        tone="steel"
      />
    </Moving>
  ));
}
