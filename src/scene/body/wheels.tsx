import { useMemo } from "react";
import { type Corner, corners } from "../chassis/road";
import { WheelCorner } from "../chassis/wheel-corner";
import { mix } from "../core/curve";
import { PartMaterial } from "../core/part-group";
import { BothSides, Cylinder, Surface, type Vec3 } from "../core/primitives";
import { AXLE_Z } from "../models/layout";
import { ARCH } from "./skin";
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

/** The liner covers the arch from its edge to just behind the tyre. */
const LINER = { radius: 0.34, inner: 0.645, outer: 0.85, hub: 0.17 };

/** Along the arch from front to back, `radius` away from the wheel's middle. */
function onArch(share: number, radius: number): [y: number, z: number] {
  const straight = 0.2;
  const drop = Math.max(straight - share, share - (1 - straight), 0) / straight;
  const turn = Math.min(Math.max(share - straight, 0) / (1 - 2 * straight), 1);
  const angle = turn * Math.PI;
  return [
    ARCH.y + Math.sin(angle) * radius - drop * 0.13,
    Math.cos(angle) * radius,
  ];
}
const linerTop = (u: number, v: number): Vec3 => {
  const [y, z] = onArch(u, LINER.radius);
  return [mix(LINER.inner, LINER.outer, v), y, z];
};
const linerWall = (u: number, v: number): Vec3 => {
  const [y, z] = onArch(u, mix(LINER.hub, LINER.radius, v));
  return [LINER.inner, y, z];
};

export function FenderLiners() {
  return [AXLE_Z, -AXLE_Z].map((z) => (
    <group key={z} position={[0, 0, z]}>
      <BothSides>
        <Surface shape={linerTop} segments={[48, 1]} tone="plastic" />
        <Surface shape={linerWall} segments={[48, 1]} tone="plastic" />
      </BothSides>
    </group>
  ));
}
