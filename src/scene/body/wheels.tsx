import { useMemo } from "react";
import { type Corner, corners } from "../chassis/road";
import { WheelCorner } from "../chassis/wheel-corner";
import { PartMaterial } from "../core/part-group";
import { Cylinder } from "../core/primitives";
import { wheelPositions } from "../models/layout";
import { Star } from "./star";
import { createRim, createTire, createWheelFace } from "./wheel-shapes";

const bolts = Array.from({ length: 5 }, (_, index) => (index * Math.PI) / 2.5);

const tireSizes = {
  front: { radius: 0.317, width: 0.225 },
  rear: { radius: 0.314, width: 0.245 },
};

/** Lathes turn around y and extrusions face z; both should face x. */
const TURNED_TO_X = [0, 0, -Math.PI / 2] as const;
const FACING_X = [0, Math.PI / 2, 0] as const;

/** Metres the wheel and its bolts come off when taken apart. */
const WHEEL_PULL = 0.95;
const BOLT_PULL = 1.15;

const cornerKey = ({ axle, side }: Corner) => `${axle}${side}`;

export function Wheels() {
  const face = useMemo(createWheelFace, []);
  const rim = useMemo(createRim, []);
  return corners.map((corner) => (
    <WheelCorner
      key={cornerKey(corner)}
      corner={corner}
      isRolling
      pull={WHEEL_PULL}
    >
      <mesh geometry={rim} rotation={TURNED_TO_X}>
        <PartMaterial tone="silver" />
      </mesh>
      <mesh geometry={face} position={[0.076, 0, 0]} rotation={FACING_X}>
        <PartMaterial tone="silver" />
      </mesh>
      <Cylinder
        at={[0.068, 0, 0]}
        radius={0.076}
        length={0.03}
        axis="x"
        tone="silver"
      />
      <group position={[0.102, 0, 0]} rotation={FACING_X}>
        <Star at={[0, 0, 0]} radius={0.031} back="silver" />
      </group>
    </WheelCorner>
  ));
}

export function WheelBolts() {
  return corners.map((corner) => (
    <WheelCorner
      key={cornerKey(corner)}
      corner={corner}
      isRolling
      pull={BOLT_PULL}
    >
      {bolts.map((angle) => (
        <Cylinder
          key={angle}
          at={[0.094, Math.cos(angle) * 0.056, Math.sin(angle) * 0.056]}
          radius={0.0095}
          length={0.018}
          axis="x"
          tone="iron"
        />
      ))}
    </WheelCorner>
  ));
}

export function Tires() {
  return corners.map((corner) => (
    <WheelCorner
      key={cornerKey(corner)}
      corner={corner}
      isRolling
      pull={WHEEL_PULL}
    >
      <Tire {...tireSizes[corner.axle]} />
    </WheelCorner>
  ));
}

function Tire({ radius, width }: { radius: number; width: number }) {
  const geometry = useMemo(() => createTire(radius, width), [radius, width]);
  return (
    <mesh geometry={geometry} rotation={TURNED_TO_X}>
      <PartMaterial tone="rubber" />
    </mesh>
  );
}

/** Upper part of the arch, open at the bottom; angles as three.js wants them. */
const LINER = {
  radius: 0.338,
  width: 0.3,
  start: -0.25,
  sweep: Math.PI + 0.5,
};

export function FenderLiners() {
  return wheelPositions.map(([x, y, z]) => {
    const side = Math.sign(x);
    return (
      <group key={`${x}${z}`} position={[side * 0.71, y, z]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry
            args={[
              LINER.radius,
              LINER.radius,
              LINER.width,
              40,
              1,
              true,
              LINER.start,
              LINER.sweep,
            ]}
          />
          <PartMaterial tone="plastic" />
        </mesh>
        <mesh position={[side * -0.09, 0, 0]} rotation={FACING_X}>
          <ringGeometry
            args={[0.2, LINER.radius, 40, 1, LINER.start, LINER.sweep]}
          />
          <PartMaterial tone="plastic" />
        </mesh>
      </group>
    );
  });
}
