import { Html } from "@react-three/drei";
import { powerColor } from "../close-up/flow-colors";
import { FlowStream } from "../close-up/flow-stream";
import type { Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { AXLE_Z, WHEEL_X, WHEEL_Y } from "../models/layout";
import { engagedClutches, type Gear } from "./gearbox";
import {
  AXLE_Y,
  clutchZ,
  DIFFERENTIAL_NOSE_Z,
  GEARBOX_END_Z,
  gearSetZ,
  SHAFT_Y,
} from "./layout";

const RING_Y = SHAFT_Y + 0.082;
const CARRIER_Y = SHAFT_Y + 0.062;

const intoGearbox: Vec3[] = [
  [0, SHAFT_Y, 0.95],
  [0, SHAFT_Y, 0.76],
];
const outOfGearbox: Vec3[] = [
  [0, CARRIER_Y, gearSetZ.middle],
  [0, SHAFT_Y, 0.5],
  [0, SHAFT_Y, GEARBOX_END_Z],
];
/** Low gears pass through the front, the rear and then the middle set. */
const throughAllSets: Vec3[] = [
  ...intoGearbox,
  [0, RING_Y, gearSetZ.front],
  [0, CARRIER_Y, gearSetZ.front - 0.02],
  [0, RING_Y, gearSetZ.rear + 0.02],
  [0, CARRIER_Y, gearSetZ.rear - 0.02],
  [0, RING_Y, gearSetZ.middle - 0.02],
  ...outOfGearbox,
];
/** From third gear on, K2 leads straight to the middle set. */
const directly: Vec3[] = [
  [0, SHAFT_Y, 0.95],
  [0, SHAFT_Y, 0.68],
  [0, RING_Y, clutchZ.K2],
  [0, RING_Y, gearSetZ.middle + 0.01],
  ...outOfGearbox,
];
const nowhere: Vec3[] = [...intoGearbox, [0, RING_Y, gearSetZ.front]];

const gearboxPaths: Record<Gear, Vec3[]> = {
  R: throughAllSets,
  N: nowhere,
  "1": throughAllSets,
  "2": throughAllSets,
  "3": directly,
  "4": directly,
  "5": directly,
};

const toDifferential: Vec3[] = [
  [0, SHAFT_Y, GEARBOX_END_Z],
  [0, AXLE_Y, DIFFERENTIAL_NOSE_Z],
  [0, AXLE_Y, -AXLE_Z + 0.08],
];
const toWheels = [1, -1].map((side): Vec3[] => [
  [0, AXLE_Y, -AXLE_Z + 0.08],
  [side * 0.05, AXLE_Y, -AXLE_Z],
  [side * (WHEEL_X - 0.08), WHEEL_Y, -AXLE_Z],
]);

export function PowerFlow() {
  const { gear } = useAssembly("drivetrain");
  return (
    <>
      <FlowStream points={gearboxPaths[gear]} color={powerColor} />
      {gear !== "N" && (
        <>
          <FlowStream points={toDifferential} color={powerColor} />
          {toWheels.map((points) => (
            <FlowStream key={points[2][0]} points={points} color={powerColor} />
          ))}
        </>
      )}
      {engagedClutches[gear].map((id) => (
        <Html
          key={id}
          center
          position={[
            0,
            SHAFT_Y + (id.startsWith("K") ? 0.17 : 0.22),
            clutchZ[id],
          ]}
          className="pointer-events-none rounded-md border bg-background/80 px-1.5 py-0.5 font-medium text-foreground text-xs"
          zIndexRange={[5, 0]}
        >
          {id}
        </Html>
      ))}
    </>
  );
}
