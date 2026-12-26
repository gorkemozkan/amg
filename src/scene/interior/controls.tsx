import { Star } from "../body/star";
import {
  BothSides,
  Box,
  Cylinder,
  Ring,
  Rod,
  type Vec3,
} from "../core/primitives";
import { Pad } from "./pad";
import { SEAT_X } from "./seats";

const keys: Vec3[] = [
  [0, 0.017, 0],
  [0, -0.017, 0],
  [0.017, 0, 0],
  [-0.017, 0, 0],
];

/** Drawn facing the driver, so +z of the group points backwards. */
export function SteeringWheel() {
  return (
    <group position={[SEAT_X, 0.79, 0.2]} rotation={[-0.42, Math.PI, 0]}>
      <Ring at={[0, 0, 0]} radius={0.183} thickness={0.0155} tone="leather" />
      <Pad
        at={[0, -0.006, 0.004]}
        size={[0.15, 0.135, 0.06]}
        softness={0.6}
        tone="leather"
      />
      <Star at={[0, 0, 0.036]} radius={0.024} />
      <BothSides>
        <Pad
          at={[0.115, 0.004, -0.004]}
          size={[0.125, 0.05, 0.026]}
          softness={0.5}
          tone="plastic"
        />
        <Pad
          at={[0.028, -0.115, -0.004]}
          size={[0.022, 0.13, 0.02]}
          rotation={[0, 0, 0.1]}
          softness={0.5}
          tone="silver"
        />
        <group position={[0.102, 0.004, 0.01]}>
          <Ring
            at={[0, 0, 0]}
            radius={0.024}
            thickness={0.0015}
            tone="chrome"
          />
          {keys.map((at) => (
            <Box
              key={at.join()}
              at={at}
              size={[0.01, 0.01, 0.006]}
              radius={0.002}
              tone="silver"
            />
          ))}
        </group>
      </BothSides>
      <Cylinder
        at={[0, 0, -0.09]}
        radius={[0.036, 0.05]}
        length={0.14}
        axis="z"
        tone="plastic"
      />
    </group>
  );
}

export function CruiseControl() {
  return (
    <>
      <Rod
        from={[0.41, 0.785, 0.3]}
        to={[0.52, 0.81, 0.275]}
        radius={0.007}
        tone="plastic"
      />
      <Rod
        from={[0.512, 0.808, 0.277]}
        to={[0.562, 0.82, 0.265]}
        radius={0.0115}
        tone="plastic"
      />
      <Cylinder
        at={[0.548, 0.8165, 0.268]}
        radius={0.0125}
        length={0.006}
        axis="x"
        tone="silver"
      />
    </>
  );
}

/** Frame of the console: +z runs forward, up towards the dashboard. */
const CONSOLE = {
  position: [0, 0.585, 0.08] as Vec3,
  rotation: [-0.06, 0, 0] as Vec3,
};
const shutter = Array.from({ length: 9 }, (_, index) => -0.035 - index * 0.019);

export function CenterConsole() {
  return (
    <group position={CONSOLE.position} rotation={CONSOLE.rotation}>
      <Pad
        at={[0, -0.1, -0.1]}
        size={[0.24, 0.19, 0.82]}
        softness={0.2}
        tone="plastic"
      />
      <Box
        at={[0, -0.002, 0.075]}
        size={[0.2, 0.014, 0.46]}
        radius={0.006}
        tone="silver"
      />
      {shutter.map((z) => (
        <Box
          key={z}
          at={[0, 0.008, z]}
          size={[0.15, 0.008, 0.016]}
          radius={0.003}
          tone="gloss"
        />
      ))}
      <Cylinder
        at={[-0.055, 0.012, 0.03]}
        radius={0.02}
        length={0.024}
        tone="chrome"
      />
      <Cylinder
        at={[-0.055, 0.026, 0.03]}
        radius={0.016}
        length={0.006}
        tone="gloss"
      />
      <BothSides>
        <Pad
          at={[0.048, 0.035, -0.37]}
          size={[0.093, 0.075, 0.3]}
          softness={0.4}
          tone="leather"
        />
      </BothSides>
    </group>
  );
}

export function GearSelector() {
  return (
    <group position={CONSOLE.position} rotation={CONSOLE.rotation}>
      <Box
        at={[0.01, 0.007, 0.14]}
        size={[0.13, 0.008, 0.15]}
        radius={0.004}
        tone="gloss"
      />
      <Cylinder
        at={[0.01, 0.036, 0.14]}
        radius={[0.015, 0.05]}
        length={0.056}
        tone="leather"
      />
      <Rod
        from={[0.01, 0.05, 0.14]}
        to={[0.01, 0.125, 0.125]}
        radius={0.009}
        tone="chrome"
      />
      <Pad
        at={[0.01, 0.142, 0.12]}
        size={[0.042, 0.075, 0.05]}
        rotation={[-0.2, 0, 0]}
        softness={0.7}
        tone="silver"
      />
    </group>
  );
}
