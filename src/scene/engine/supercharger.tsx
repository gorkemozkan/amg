import { useMemo } from "react";
import { Spinning } from "../close-up/motion";
import { Extrusion } from "../core/extrusion";
import { type Outline, polarOutline } from "../core/outlines";
import { Box, Cylinder, Ring, Surface, type Vec3 } from "../core/primitives";
import { BELT_Z, beltLoop, COMPRESSOR_RATIO, compressorPulley } from "./layout";

const { x: SHAFT_X, y: SHAFT_Y } = compressorPulley;
const ROTOR_LENGTH = 0.2;
const ROTOR_GAP = 0.052;
/** Each rotor twists by a sixth of a turn along its length. */
const TWIST = Math.PI / 3;

const rotorShape =
  (direction: 1 | -1) =>
  (u: number, v: number): Vec3 => {
    const angle = v * Math.PI * 2;
    const radius = 0.026 + 0.0085 * Math.cos(angle * 3);
    const turned = angle + direction * TWIST * u;
    return [
      Math.cos(turned) * radius,
      Math.sin(turned) * radius,
      (u - 0.5) * ROTOR_LENGTH,
    ];
  };

/** The second rotor's lobes reach into the gaps of the first. */
const rotors = [
  { y: 0, shape: rotorShape(1), direction: 1 },
  { y: -ROTOR_GAP, shape: rotorShape(-1), direction: -1 },
] as const;

const pulleySpokes = polarOutline(
  (angle) => 0.024 + 0.006 * Math.cos(angle * 5),
);

export function Supercharger() {
  return (
    <>
      <group position={[SHAFT_X, SHAFT_Y, 0]}>
        {rotors.map(({ y, shape, direction }) => (
          <group key={y} position={[0, y, 0]}>
            <Spinning ratio={COMPRESSOR_RATIO * direction}>
              <Surface shape={shape} segments={[24, 60]} tone="chrome" />
              <Cylinder
                at={[0, 0, 0]}
                radius={0.009}
                length={ROTOR_LENGTH + 0.03}
                axis="z"
                tone="steel"
              />
            </Spinning>
          </group>
        ))}
        <Spinning ratio={COMPRESSOR_RATIO}>
          <Cylinder
            at={[0, 0, 0.2]}
            radius={0.008}
            length={0.2}
            axis="z"
            tone="steel"
          />
          <Ring
            at={[0, 0, BELT_Z]}
            radius={compressorPulley.radius - 0.004}
            thickness={0.004}
            tone="iron"
          />
          <Extrusion
            outline={pulleySpokes}
            at={[0, 0, BELT_Z]}
            depth={0.018}
            tone="aluminium"
          />
        </Spinning>
      </group>
      <Casing />
      <DriveBelt />
    </>
  );
}

function Casing() {
  const middleY = SHAFT_Y - ROTOR_GAP / 2;
  return (
    <>
      <Box
        at={[SHAFT_X, middleY, 0]}
        size={[0.09, 0.14, 0.23]}
        radius={0.035}
        tone="housing"
      />
      {[-0.08, -0.04, 0, 0.04, 0.08].map((z) => (
        <Box
          key={z}
          at={[SHAFT_X, middleY, z]}
          size={[0.1, 0.15, 0.006]}
          tone="housing"
        />
      ))}
      <Cylinder
        at={[SHAFT_X, SHAFT_Y, 0.18]}
        radius={[0.022, 0.034]}
        length={0.13}
        axis="z"
        tone="housing"
      />
      <Box
        at={[SHAFT_X + 0.052, middleY + 0.02, 0]}
        size={[0.003, 0.028, 0.12]}
        radius={0.001}
        tone="yellow"
      />
    </>
  );
}

/** A flat band around the crank, water pump and compressor pulleys. */
function DriveBelt() {
  const outline = useMemo((): Outline => {
    const steps = 160;
    const edge = (gap: number) =>
      Array.from({ length: steps + 1 }, (_, index) => {
        const { x, y, heading } = beltLoop.at(
          (index / steps) * beltLoop.length * 0.99999,
        );
        const outward = heading + Math.PI / 2;
        return [
          x + Math.cos(outward) * gap,
          y + Math.sin(outward) * gap,
        ] as const;
      });
    return [...edge(0.0035), ...edge(-0.0005).reverse()];
  }, []);
  return (
    <Extrusion
      outline={outline}
      at={[0, 0, BELT_Z]}
      depth={0.02}
      tone="rubber"
    />
  );
}
