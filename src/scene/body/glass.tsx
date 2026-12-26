import { BothSides, Tube, type Vec3 } from "../core/primitives";
import { WindowTrim } from "./sides";
import { onTop } from "./skin";
import { SkinLine, SkinPanel, trace } from "./skin-panel";

/** Where the glass roof meets the windscreen and the rear window. */
const roofSeams = [
  [
    [0, 0.03],
    [0.3, 0.018],
    [0.565, -0.03],
  ],
  [
    [0, -1.17],
    [0.3, -1.155],
    [0.55, -1.1],
  ],
].map((line) => trace(line as [number, number][], onTop));

export function Windows() {
  return (
    <>
      <BothSides>
        <SkinPanel name="roofGlass" tone="darkGlass" />
        <SkinPanel name="sideWindows" tone="darkGlass" depth={0.003} />
        {roofSeams.map((points) => (
          <SkinLine
            key={points[0].join()}
            points={points}
            width={0.006}
            tone="seam"
          />
        ))}
      </BothSides>
      <WindowTrim />
    </>
  );
}

export function Sunroof() {
  return (
    <BothSides>
      <SkinPanel name="frontRoofPanel" tone="darkGlass" depth={-0.004} />
      <SkinPanel name="rearRoofPanel" tone="darkGlass" depth={-0.002} />
    </BothSides>
  );
}

/** Each arm lies along the lower edge of the windscreen. */
const arms: { blade: Vec3[]; arm: Vec3[] }[] = [
  {
    blade: trace(
      [
        [0.62, 0.835],
        [0.35, 0.905],
        [0.06, 0.925],
      ],
      (x, z) => onTop(x, z, 0.014),
    ),
    arm: trace(
      [
        [0.5, 0.95],
        [0.42, 0.93],
        [0.34, 0.905],
      ],
      (x, z) => onTop(x, z, 0.022),
    ),
  },
  {
    blade: trace(
      [
        [0.02, 0.945],
        [0.25, 0.94],
        [0.5, 0.885],
      ],
      (x, z) => onTop(x, z, 0.014),
    ),
    arm: trace(
      [
        [0.1, 0.99],
        [0.18, 0.965],
        [0.26, 0.94],
      ],
      (x, z) => onTop(x, z, 0.022),
    ),
  },
];

export function Wipers() {
  return arms.map(({ blade, arm }, index) => (
    <group key={blade[0].join()} scale={[index === 0 ? 1 : -1, 1, 1]}>
      <Tube points={blade} radius={0.006} tone="rubber" />
      <Tube points={arm} radius={0.008} tone="gloss" />
    </group>
  ));
}
