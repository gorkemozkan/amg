import { Moving, Spinning } from "../close-up/motion";
import { Extrusion } from "../core/extrusion";
import { polarOutline } from "../core/outlines";
import { Coil, Cylinder } from "../core/primitives";
import {
  cylinders,
  liftAround,
  VALVE_LIFT,
  type ValveKind,
  valveLift,
  valvePeaks,
} from "./kinematics";
import { CAM_X, CAM_Y, HEAD_FLOOR_Y, VALVE_X, valveOffsets } from "./layout";

/** Intake is on the car's left, where the manifold sits. */
const sides: { kind: ValveKind; side: 1 | -1 }[] = [
  { kind: "intake", side: 1 },
  { kind: "exhaust", side: -1 },
];

const LOBE_BASE = 0.012;
const ROLLER_RADIUS = 0.006;
/** Valves lean outwards and point straight at their camshaft. */
const LEAN = Math.atan2(CAM_X - VALVE_X, CAM_Y - HEAD_FLOOR_Y);
const CAM_DISTANCE = Math.hypot(CAM_X - VALVE_X, CAM_Y - HEAD_FLOOR_Y);
const ROLLER_Y = CAM_DISTANCE - LOBE_BASE - ROLLER_RADIUS;
const SPRING_FROM = 0.036;
const SPRING_LENGTH = ROLLER_Y - 0.01 - SPRING_FROM;

/** The cam turns at half speed, so its angles count double. */
const lobe = polarOutline(
  (angle) => LOBE_BASE + VALVE_LIFT * liftAround(angle * 2),
);

export function Camshafts() {
  return sides.map(({ kind, side }) => {
    const towardsValve = Math.atan2(
      HEAD_FLOOR_Y - CAM_Y,
      side * -(CAM_X - VALVE_X),
    );
    return (
      <group key={kind} position={[side * CAM_X, CAM_Y, 0]}>
        <Spinning ratio={0.5}>
          <Cylinder
            at={[0, 0, 0]}
            radius={0.0095}
            length={0.43}
            axis="z"
            tone="steel"
          />
          {[0.19, 0.09, 0, -0.09, -0.19].map((z) => (
            <Cylinder
              key={z}
              at={[0, 0, z]}
              radius={0.0125}
              length={0.014}
              axis="z"
              tone="chrome"
            />
          ))}
          {cylinders.flatMap(({ number, z, firesAt }) =>
            valveOffsets.map((offset) => (
              <Extrusion
                key={`${number}${offset}`}
                outline={lobe}
                at={[0, 0, z + offset]}
                rotation={[
                  0,
                  0,
                  towardsValve + (firesAt + valvePeaks[kind]) / 2,
                ]}
                depth={0.012}
                tone="steel"
              />
            )),
          )}
        </Spinning>
      </group>
    );
  });
}

export function Valves() {
  return cylinders.flatMap(({ number, z, firesAt }) =>
    sides.flatMap(({ kind, side }) =>
      valveOffsets.map((offset) => (
        <group
          key={`${number}${kind}${offset}`}
          position={[side * VALVE_X, HEAD_FLOOR_Y, z + offset]}
          rotation={[0, 0, -side * LEAN]}
        >
          <Valve kind={kind} firesAt={firesAt} />
        </group>
      )),
    ),
  );
}

function Valve({ kind, firesAt }: { kind: ValveKind; firesAt: number }) {
  const headRadius = kind === "intake" ? 0.0165 : 0.0145;
  return (
    <>
      <Moving
        pose={(group, { angle: crankAngle }) => {
          group.position.y = -VALVE_LIFT * valveLift(crankAngle, firesAt, kind);
        }}
      >
        <Cylinder
          at={[0, 0.001, 0]}
          radius={headRadius}
          length={0.002}
          tone="chrome"
        />
        <Cylinder
          at={[0, 0.006, 0]}
          radius={[0.003, headRadius]}
          length={0.008}
          tone="chrome"
        />
        <Cylinder
          at={[0, ROLLER_Y / 2, 0]}
          radius={0.003}
          length={ROLLER_Y}
          tone="chrome"
        />
        <Cylinder
          at={[0, SPRING_FROM + SPRING_LENGTH, 0]}
          radius={[0.0105, 0.007]}
          length={0.004}
          tone="steel"
        />
        <Cylinder
          at={[0, ROLLER_Y, 0]}
          radius={ROLLER_RADIUS}
          length={0.011}
          axis="z"
          tone="brass"
        />
      </Moving>
      <group position={[0, SPRING_FROM, 0]}>
        <Moving
          pose={(group, { angle: crankAngle }) => {
            const squeeze = VALVE_LIFT * valveLift(crankAngle, firesAt, kind);
            group.scale.y = 1 - squeeze / SPRING_LENGTH;
          }}
        >
          <Coil
            from={[0, 0, 0]}
            to={[0, SPRING_LENGTH, 0]}
            radius={0.0088}
            turns={4}
            wire={0.0014}
            tone="blue"
          />
        </Moving>
      </group>
    </>
  );
}
