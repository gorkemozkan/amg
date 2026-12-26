import { signedPower } from "../core/curve";
import { BothSides, Box, Surface, Tube, type Vec3 } from "../core/primitives";
import { AXLE_Z } from "../models/layout";
import { Badge } from "./lettering";
import { OnSkin } from "./on-skin";
import { sideWindows } from "./outlines";
import { onCorner, onSide, onTop } from "./skin";
import { SkinLine, SkinPanel, SkinWalls, trace } from "./skin-panel";
import { Star } from "./star";

/** Gaps between the panels, as [z, y] seen from the side. */
const gaps = [
  // Front door, front edge.
  [
    [0.752, 0.868],
    [0.785, 0.77],
    [0.795, 0.66],
    [0.787, 0.5],
    [0.77, 0.36],
    [0.762, 0.285],
  ],
  // Between the doors.
  [
    [-0.32, 0.968],
    [-0.298, 0.8],
    [-0.292, 0.62],
    [-0.298, 0.42],
    [-0.306, 0.285],
  ],
  // Rear door, around the wheel.
  [
    [-1.352, 1.006],
    [-1.325, 0.9],
    [-1.26, 0.767],
    [-1.147, 0.632],
    [-1.03, 0.512],
    [-0.965, 0.4],
    [-0.943, 0.285],
  ],
  // Along the top of the skirt.
  [
    [1.0, 0.272],
    [0.4, 0.274],
    [-0.4, 0.276],
    [-0.99, 0.276],
  ],
  // Rear bumper, from the lamp to the wheel.
  [
    [-2.05, 0.694],
    [-1.95, 0.682],
    [-1.78, 0.655],
    [-1.645, 0.615],
  ],
].map((line) => trace(line as [number, number][], onSide, { tension: 0.45 }));

const bonnetGap = trace(
  [
    [0.755, 0.83],
    [0.77, 1.0],
    [0.785, 1.25],
    [0.79, 1.45],
    [0.785, 1.6],
    [0.765, 1.69],
  ],
  onTop,
);
const bumperGap = trace(
  [
    [72, 0.733],
    [76, 0.66],
    [80.5, 0.6],
  ],
  (degrees, y) => onCorner("front", degrees, y),
);

/** Bright line around the side windows, thicker along the doors. */
const windowFrame = [...sideWindows, sideWindows[0]].map(([z, y]) =>
  onSide(z, y),
);
const waistline = trace(
  [
    [0.735, 0.882],
    [0.45, 0.912],
    [0.1, 0.946],
    [-0.318, 0.974],
    [-0.9, 0.998],
    [-1.33, 1.014],
  ],
  onSide,
);
/** The posts between the side windows. */
const posts = [
  [
    [-0.262, 0.98],
    [-0.3, 1.16],
    [-0.328, 1.352],
  ],
  [
    [-0.945, 1.01],
    [-0.955, 1.16],
    [-0.962, 1.31],
  ],
].map((line) => trace(line as [number, number][], onSide));

const doorTrim = trace(
  [
    [0.89, 0.314],
    [0.4, 0.332],
    [-0.3, 0.357],
    [-0.925, 0.383],
  ],
  onSide,
);

const handles: { z: number; y: number }[] = [
  { z: -0.118, y: 0.853 },
  { z: -1.045, y: 0.912 },
];

const fuelFlap = trace(
  [
    [-1.435, 0.945],
    [-1.64, 0.945],
    [-1.65, 0.93],
    [-1.65, 0.83],
    [-1.635, 0.815],
    [-1.445, 0.812],
    [-1.43, 0.83],
    [-1.425, 0.93],
  ],
  onSide,
  { closed: true, tension: 0.2 },
);

export function PaintedMetal() {
  return (
    <>
      <BothSides>
        <SkinPanel name="metal" tone="paint" />
        <SkinWalls name="wheelArches" tone="paint" depth={0.03} />
        <SkinPanel name="cowl" tone="plastic" />
        {[...gaps, bonnetGap, bumperGap].map((points) => (
          <SkinLine
            key={points[0].join()}
            points={points}
            width={0.005}
            lift={0.002}
            tone="seam"
          />
        ))}
        <SkinLine points={doorTrim} width={0.011} lift={0.003} tone="silver" />
        {handles.map(({ z, y }) => (
          <DoorHandle key={z} z={z} y={y} />
        ))}
      </BothSides>
      {/* Only on the right side. */}
      <group scale={[-1, 1, 1]}>
        <SkinLine points={fuelFlap} width={0.004} tone="seam" />
      </group>
      <OnSkin at={onTop(0, 1.93)} lift={0.002}>
        <Star at={[0, 0, 0]} radius={0.028} back="navy" />
      </OnSkin>
      <Badge text="AVANTGARDE" at={onSide(AXLE_Z - 0.47, 0.585)} size={0.013} />
    </>
  );
}

function DoorHandle({ z, y }: { z: number; y: number }) {
  const [x] = onSide(z, y);
  return (
    <group position={[x, y, z]} rotation={[0.05, 0, 0]}>
      <Box
        at={[0.018, 0.004, 0]}
        size={[0.02, 0.03, 0.215]}
        radius={0.0095}
        tone="paint"
      />
      <Box
        at={[0.004, 0.004, 0.09]}
        size={[0.03, 0.022, 0.03]}
        radius={0.008}
        tone="paint"
      />
      <Box
        at={[0.004, 0.004, -0.09]}
        size={[0.03, 0.022, 0.03]}
        radius={0.008}
        tone="paint"
      />
    </group>
  );
}

export function WindowTrim() {
  return (
    <BothSides>
      <SkinLine points={windowFrame} width={0.009} lift={0.002} tone="silver" />
      <SkinLine points={waistline} width={0.017} lift={0.003} tone="silver" />
      {posts.map((points) => (
        <SkinLine
          key={points[0].join()}
          points={points}
          width={0.03}
          lift={0.002}
          tone="gloss"
        />
      ))}
    </BothSides>
  );
}

/** Round in front, flat towards the driver, thinner at the outer end. */
const mirrorShell = (u: number, v: number): Vec3 => {
  const around = u * Math.PI * 2;
  const up = (v - 0.5) * Math.PI;
  const across =
    signedPower(Math.cos(up), 0.75) * signedPower(Math.cos(around), 0.7);
  const ahead =
    signedPower(Math.cos(up), 0.75) * signedPower(Math.sin(around), 0.7);
  const taper = 1 - 0.16 * (across + 1);
  return [
    across * 0.104,
    signedPower(Math.sin(up), 0.75) * 0.072 * taper + across * 0.004,
    ahead * (ahead > 0 ? 0.105 : 0.048) - (across + 1) * 0.014,
  ];
};
const mirrorLamp: Vec3[] = [
  [-0.03, -0.012, 0.1],
  [0.05, -0.008, 0.077],
  [0.09, -0.004, 0.038],
  [0.099, -0.002, -0.01],
];

export function Mirrors() {
  return (
    <BothSides>
      <group position={[0.935, 0.985, 0.46]}>
        <Surface shape={mirrorShell} segments={[40, 24]} tone="paint" />
        <Tube points={mirrorLamp} radius={0.0055} tone="gloss" />
        <Box
          at={[0, 0, -0.055]}
          size={[0.17, 0.1, 0.008]}
          rotation={[0, 0.1, 0]}
          radius={0.003}
          tone="chrome"
        />
        <Box
          at={[-0.075, -0.075, 0.02]}
          size={[0.14, 0.022, 0.075]}
          rotation={[0, 0, -0.25]}
          radius={0.01}
          tone="gloss"
        />
      </group>
    </BothSides>
  );
}
