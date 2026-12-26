import { mix } from "../core/curve";
import {
  BothSides,
  Cylinder,
  Ring,
  Surface,
  Tube,
  type Vec3,
} from "../core/primitives";
import { Badge, NumberPlate } from "./lettering";
import { OnSkin } from "./on-skin";
import { castToSkin, onCorner, onRear, onTop } from "./skin";
import { SkinLine, SkinPanel, SkinWalls, trace } from "./skin-panel";
import { Star } from "./star";

const onRearCorner = (degrees: number, y: number, lift = 0) =>
  onCorner("rear", degrees, y, lift);

/** The clear band with the indicator, across the middle of the lamp. */
const clearBand = trace(
  [
    [30.5, 0.77],
    [40, 0.782],
    [50, 0.794],
    [55.5, 0.803],
  ],
  onRearCorner,
);
const lampLines = [0.715, 0.735, 0.845, 0.865].map((y) =>
  trace(
    [
      [y < 0.78 ? 27 : 34, y - 0.008],
      [44, y],
      [y < 0.78 ? 50 : 55, y + 0.008],
    ],
    onRearCorner,
  ),
);
const LAMP_DEPTH = 0.02;

function TailLights() {
  return (
    <BothSides>
      <SkinPanel name="tailLight" tone="redGlass" />
      <SkinPanel name="tailLight" tone="tailLight" depth={LAMP_DEPTH} />
      <SkinWalls name="tailLight" tone="plastic" depth={LAMP_DEPTH} />
      <SkinLine points={clearBand} width={0.05} lift={0.001} tone="frosted" />
      {lampLines.map((points) => (
        <SkinLine
          key={points[0].join()}
          points={points}
          width={0.003}
          lift={0.001}
          tone="tailLight"
        />
      ))}
    </BothSides>
  );
}

/** Over the shoulder of the boot, where neither view shows the skin well. */
const overShoulder = [0.25, 0.5, 0.75].map((share) => {
  const [from, to] = [onTop(0.705, -2.14), onRearCorner(34, 0.945)];
  const inside: Vec3 = [0.45, 0.8, -1.95];
  return castToSkin(inside, [
    mix(from[0], to[0], share) - inside[0],
    mix(from[1], to[1], share) - inside[1],
    mix(from[2], to[2], share) - inside[2],
  ]);
});
/** Around the boot lid: from the rear window, past the lamp, to the middle. */
const bootGap = [
  ...trace(
    [
      [0.655, -1.79],
      [0.69, -1.9],
      [0.705, -2.05],
      [0.705, -2.14],
    ],
    onTop,
  ),
  ...overShoulder,
  ...trace(
    [
      [34, 0.945],
      [32.5, 0.912],
      [28.5, 0.83],
      [23.5, 0.73],
      [18.5, 0.648],
    ],
    onRearCorner,
  ),
  ...trace(
    [
      [0.47, 0.618],
      [0.25, 0.606],
      [0, 0.604],
    ],
    onRear,
  ),
];
const plateTrim = trace(
  [
    [-0.47, 0.9],
    [0, 0.903],
    [0.47, 0.9],
  ],
  onRear,
);
const sensors = [onRear(0.29, 0.475), onRearCorner(33, 0.49)];

/** Boot lid, lamps, badges and plate: painted or fixed to the paint. */
export function RearEnd() {
  const [, , starZ] = onRear(0, 0.975);
  const [, , plateZ] = onRear(0, 0.79);
  const facingBack = (tilt: number): Vec3 => [tilt, Math.PI, 0];
  return (
    <>
      <TailLights />
      <BothSides>
        <SkinLine points={bootGap} width={0.005} lift={0.002} tone="seam" />
        <SkinPanel name="diffuser" tone="plastic" depth={-0.004} />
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
      <Tube points={plateTrim} radius={0.0095} tone="chrome" />
      <NumberPlate at={[0, 0.785, plateZ - 0.012]} rotation={facingBack(0)} />
      <Star
        at={[0, 0.975, starZ - 0.006]}
        radius={0.043}
        rotation={facingBack(0)}
      />
      <Badge text="C 180" at={onRear(0.56, 0.955)} size={0.032} />
      <Badge text="AMG" at={onRear(-0.56, 0.955)} size={0.032} />
    </>
  );
}

/** A thin black lip along the edge of the boot. */
const lip = (u: number, v: number): Vec3 => {
  const x = mix(-0.6, 0.6, u);
  const z = -2.275 + 0.16 * x * x + 0.18 * x ** 6;
  const front = onTop(x, z + 0.05, -0.001);
  const edge = onTop(x, z);
  const tip: Vec3 = [x, edge[1] + 0.017, edge[2] - 0.016];
  const under: Vec3 = [x, edge[1] - 0.006, edge[2] - 0.006];
  const [from, to, share] =
    v < 0.7 ? [front, tip, v / 0.7] : [tip, under, (v - 0.7) / 0.3];
  return [x, mix(from[1], to[1], share), mix(from[2], to[2], share)];
};

export function RearSpoiler() {
  return <Surface shape={lip} segments={[60, 10]} tone="gloss" />;
}

/** Shark fin at the back of the roof. */
export function Antenna() {
  const [x, y, z] = onTop(0, -1.12);
  return (
    <Cylinder
      at={[x, y + 0.02, z]}
      radius={[0.004, 0.02]}
      length={0.05}
      tone="gloss"
    />
  );
}
