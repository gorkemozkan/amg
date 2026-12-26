import { BothSides, Box, Cylinder, Ring, type Vec3 } from "../core/primitives";
import { Pad } from "./pad";

const doors = [
  { y: 0.8, z: 0.1, length: 0.76, speakerZ: 0.47, armrest: 0.52 },
  { y: 0.845, z: -0.7, length: 0.6, speakerZ: -0.52, armrest: 0.42 },
];
/** The strips rise towards the back, like the windows. */
const STRIP_SLOPE = 0.045;

/** Bright strips, pull handles, armrests and speaker rings. */
export function DoorTrim() {
  return (
    <BothSides>
      {doors.map(({ y, z, length, speakerZ, armrest }) => (
        <group key={z}>
          <Box
            at={[0.75, y, z]}
            size={[0.01, 0.042, length]}
            rotation={[STRIP_SLOPE, 0, 0]}
            radius={0.004}
            tone="silver"
          />
          <Box
            at={[0.742, y - 0.004, z + 0.2]}
            size={[0.014, 0.034, 0.1]}
            tone="chrome"
          />
          <Pad
            at={[0.722, y - 0.135, z - 0.03]}
            size={[0.08, 0.07, armrest]}
            tone="leather"
          />
          <Ring
            at={[0.75, 0.5, speakerZ]}
            radius={0.075}
            thickness={0.004}
            axis="x"
            tone="silver"
          />
          <Cylinder
            at={[0.755, 0.5, speakerZ]}
            radius={0.073}
            length={0.006}
            axis="x"
            tone="mesh"
          />
        </group>
      ))}
    </BothSides>
  );
}

const windowKeys: [x: number, z: number][] = [
  [-0.014, 0.02],
  [0.014, 0.02],
  [-0.014, -0.02],
  [0.014, -0.02],
];

export function DoorSwitches() {
  return (
    <>
      {/* The driver has all four windows and the mirrors. */}
      <SwitchPanel at={[0.715, 0.725, 0.27]} length={0.17}>
        {windowKeys.map(([x, z]) => (
          <SwitchKey key={`${x}${z}`} at={[x, 0.012, z - 0.03]} />
        ))}
        <Cylinder
          at={[0, 0.014, 0.05]}
          radius={0.013}
          length={0.012}
          tone="silver"
        />
      </SwitchPanel>
      {(
        [
          [-0.715, 0.725, 0.27],
          [-0.715, 0.735, -0.6],
          [0.715, 0.735, -0.6],
        ] as Vec3[]
      ).map((at) => (
        <SwitchPanel key={at.join()} at={at} length={0.08}>
          <SwitchKey at={[0, 0.012, 0]} />
        </SwitchPanel>
      ))}
    </>
  );
}

type SwitchPanelProps = {
  at: Vec3;
  length: number;
  children: React.ReactNode;
};

function SwitchPanel({ at, length, children }: SwitchPanelProps) {
  return (
    <group position={at} rotation={[-0.25, 0, Math.sign(at[0]) * 0.2]}>
      <Box
        at={[0, 0, 0]}
        size={[0.062, 0.018, length]}
        radius={0.006}
        tone="gloss"
      />
      {children}
    </group>
  );
}

function SwitchKey({ at }: { at: Vec3 }) {
  return (
    <Box
      at={at}
      size={[0.022, 0.012, 0.03]}
      rotation={[0.15, 0, 0]}
      radius={0.003}
      tone="silver"
    />
  );
}
