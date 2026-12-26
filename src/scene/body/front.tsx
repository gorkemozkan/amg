import { curve, mix } from "../core/curve";
import { PartMaterial } from "../core/part-group";
import { BothSides, Ring, Surface, Tube, type Vec3 } from "../core/primitives";
import { NumberPlate } from "./lettering";
import { OnSkin } from "./on-skin";
import { grille as grilleOutline } from "./outlines";
import { onCorner, onFront } from "./skin";
import { SkinLine, SkinPanel, SkinWalls, trace } from "./skin-panel";
import { Star } from "./star";

const onFrontCorner = (degrees: number, y: number, lift = 0) =>
  onCorner("front", degrees, y, lift);

const LAMP_DEPTH = 0.075;
const projectors = [
  { degrees: 31, y: 0.632, radius: 0.043 },
  { degrees: 47, y: 0.648, radius: 0.053 },
].map(({ degrees, y, radius }) => ({
  at: onFrontCorner(degrees, y, -0.05),
  radius,
}));
const indicator = trace(
  [
    [27, 0.668],
    [38, 0.703],
    [52, 0.721],
    [66, 0.727],
  ],
  (degrees, y) => onFrontCorner(degrees, y, -0.012),
);

export function Headlights() {
  return (
    <BothSides>
      <SkinPanel name="headlight" tone="clearGlass" />
      <SkinPanel name="headlight" tone="reflector" depth={LAMP_DEPTH} />
      <SkinWalls name="headlight" tone="reflector" depth={LAMP_DEPTH} />
      <SkinLine points={indicator} width={0.02} tone="frosted" />
      {projectors.map(({ at, radius }) => (
        <group key={radius} position={at} rotation={[0, 0.25, 0]}>
          <Ring
            at={[0, 0, 0]}
            radius={radius}
            thickness={0.007}
            tone="chrome"
          />
          <Ring
            at={[0, 0, -0.008]}
            radius={radius * 0.8}
            thickness={0.008}
            tone="iron"
          />
          <mesh position={[0, 0, -0.012]} scale={[1, 1, 0.55]}>
            <sphereGeometry args={[radius * 0.74, 32, 20]} />
            <PartMaterial tone="lens" />
          </mesh>
        </group>
      ))}
    </BothSides>
  );
}

const daylight = trace(
  [
    [33, 0.346],
    [46, 0.345],
    [62, 0.336],
  ],
  (degrees, y) => onFrontCorner(degrees, y, -0.012),
);
const daylightLamps = Array.from({ length: 12 }, (_, index) =>
  onFrontCorner(35 + index * 2.3, 0.3455 - index * 0.0006, -0.007),
);
const winglet = trace(
  [
    [22, 0.342],
    [28, 0.346],
    [34, 0.346],
  ],
  (degrees, y) => onFrontCorner(degrees, y, 0.001),
);
const washer = trace(
  [
    [0.43, 0.495],
    [0.55, 0.503],
    [0.57, 0.525],
    [0.47, 0.522],
  ],
  onFront,
  { closed: true, tension: 0.1 },
);
const sensors = [onFront(0.33, 0.47), onFrontCorner(33, 0.455)];

const INTAKE_DEPTH = 0.05;

export function FrontBumper() {
  return (
    <>
      <BothSides>
        <SkinPanel name="frontBumper" tone="paint" />
        {(["lowerIntake", "sideIntake"] as const).map((name) => (
          <group key={name}>
            <SkinPanel name={name} tone="mesh" depth={INTAKE_DEPTH} />
            <SkinWalls name={name} tone="plastic" depth={INTAKE_DEPTH} />
          </group>
        ))}
        <Tube points={daylight} radius={0.012} tone="silver" />
        {daylightLamps.map((at) => (
          <mesh key={at.join()} position={at}>
            <sphereGeometry args={[0.0085, 12, 8]} />
            <PartMaterial tone="daylight" />
          </mesh>
        ))}
        <Tube points={winglet} radius={0.013} tone="silver" />
        <SkinLine points={washer} width={0.003} tone="seam" />
        {sensors.map((at) => (
          <OnSkin key={at.join()} at={at}>
            <Ring
              at={[0, 0, 0]}
              radius={0.011}
              thickness={0.0012}
              tone="seam"
            />
          </OnSkin>
        ))}
      </BothSides>
      <NumberPlate
        at={[0, 0.455, onFront(0, 0.455)[2] + 0.016]}
        rotation={[0, 0, 0]}
      />
    </>
  );
}

const GRILLE_DEPTH = 0.06;
const BLADE_HALF = 0.024;
/** From the middle of the car to the end of a blade. */
const barHalf = (y: number) =>
  y < 0.64
    ? mix(0.342, 0.372, (y - 0.572) / 0.068)
    : mix(0.372, 0.404, (y - 0.64) / 0.09);

/** A broad blade, nearly flat in front, that dips towards the star. */
function createBar(height: number, dip: number) {
  return (u: number, v: number): Vec3 => {
    const half = barHalf(height) - 0.004;
    const x = mix(-half, half, u);
    const middle = height - dip * (1 - Math.abs(x) / half);
    const [, , z] = onFront(x, middle);
    const angle = mix(-0.5, 0.5, v) * Math.PI;
    const up = Math.sin(angle);
    return [
      x,
      middle + up * BLADE_HALF,
      // The lower edge reaches further forward, so each blade faces the sky.
      z - 0.024 + Math.cos(angle) ** 0.35 * 0.02 - up * 0.009,
    ];
  };
}
const bars = [
  { height: 0.735, shape: createBar(0.735, 0) },
  { height: 0.672, shape: createBar(0.672, 0.008) },
  { height: 0.609, shape: createBar(0.609, 0.022) },
];
const headerTop = curve([
  [0, 0.782],
  [0.2, 0.779],
  [0.36, 0.768],
  [0.392, 0.758],
]);
/** Bright strip from the top blade to just under the edge of the bonnet. */
const header = (u: number, v: number): Vec3 => {
  const x = mix(-0.392, 0.392, u);
  const top = onFront(x, headerTop(Math.abs(x)), -0.004);
  const [, , bladeZ] = onFront(x, 0.735);
  return [x, mix(top[1], 0.75, v), mix(top[2], bladeZ - 0.016, v)];
};
const frame = grilleOutline
  .filter(([x]) => x >= 0)
  .map(([x, y]) => onFront(x, y));

export function Grille() {
  const [, , starZ] = onFront(0, 0.645);
  return (
    <>
      <BothSides>
        <SkinPanel name="grille" tone="mesh" depth={GRILLE_DEPTH} />
        <SkinWalls name="grille" tone="plastic" depth={GRILLE_DEPTH} />
        <SkinLine points={frame} width={0.009} lift={0.002} tone="silver" />
      </BothSides>
      {bars.map(({ height, shape }) => (
        <Surface key={height} shape={shape} segments={[48, 16]} tone="silver" />
      ))}
      <Surface shape={header} segments={[48, 2]} tone="silver" />
      <Star
        at={[0, 0.645, starZ + 0.018]}
        radius={0.088}
        rotation={[-0.2, 0, 0]}
        back="darkGlass"
      />
    </>
  );
}
