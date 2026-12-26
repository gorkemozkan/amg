import { airColors } from "../close-up/flow-colors";
import { FlowStream } from "../close-up/flow-stream";
import type { Vec3 } from "../core/primitives";
import { cylinders, valveLift } from "./kinematics";
import {
  exhaustCollector,
  exhaustRunner,
  intakeRunner,
  pressureHose,
  snorkel,
  throttleHose,
} from "./layout";

/** Through the filter and down into the back of the compressor. */
const toCompressor: Vec3[] = [
  ...snorkel,
  [0.29, 0.37, 0],
  [0.29, 0.37, -0.2],
  [0.29, 0.2, -0.2],
  [0.25, 0.07, -0.1],
];
const toIntercooler: Vec3[] = [
  [0.25, 0.07, -0.1],
  [0.25, 0.06, 0.06],
  ...pressureHose,
];
const toManifold: Vec3[] = [
  [0.25, -0.02, 0.86],
  [-0.24, -0.02, 0.86],
  ...throttleHose,
  [0.2, 0.24, -0.18],
  [0.2, 0.24, 0.15],
];
const toCatalyst: Vec3[] = [
  exhaustCollector,
  [-0.24, 0, -0.24],
  [-0.24, -0.08, -0.36],
];

const branches = cylinders.map(({ number, z, firesAt }) => ({
  number,
  firesAt,
  intake: [
    ...intakeRunner(z),
    [0.06, 0.268, z],
    [0.028, 0.245, z],
    [0.015, 0.21, z],
  ] satisfies Vec3[],
  exhaust: [
    [-0.012, 0.215, z],
    [-0.028, 0.245, z],
    [-0.06, 0.268, z],
    ...exhaustRunner(z),
  ] satisfies Vec3[],
}));

export function AirFlow() {
  return (
    <>
      <FlowStream points={toCompressor} color={airColors.cold} />
      <FlowStream points={toIntercooler} color={airColors.hot} />
      <FlowStream points={toManifold} color={airColors.cold} />
      {branches.map(({ number, firesAt, intake, exhaust }) => (
        <group key={number}>
          <FlowStream
            points={intake}
            color={airColors.cold}
            size={0.0045}
            spacing={0.016}
            strength={({ angle: crankAngle }) =>
              valveLift(crankAngle, firesAt, "intake")
            }
          />
          <FlowStream
            points={exhaust}
            color={airColors.exhaust}
            size={0.0045}
            spacing={0.016}
            strength={({ angle: crankAngle }) =>
              valveLift(crankAngle, firesAt, "exhaust")
            }
          />
        </group>
      ))}
      <FlowStream points={toCatalyst} color={airColors.exhaust} />
    </>
  );
}
