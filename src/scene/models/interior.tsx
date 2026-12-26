import {
  BothSides,
  Box,
  Cylinder,
  Ring,
  Rod,
  type Vec3,
} from "../core/primitives";
import type { SystemModel } from "./types";

const SEAT_X = 0.37;
const seatBolts: Vec3[] = [
  [0.17, 0.27, 0.12],
  [0.57, 0.27, 0.12],
  [0.17, 0.27, -0.34],
  [0.57, 0.27, -0.34],
];

export const interior: SystemModel<"interior"> = {
  parts: {
    seats: () => (
      <>
        <BothSides>
          <FrontSeat />
        </BothSides>
        <Box at={[0, 0.43, -0.98]} size={[1.26, 0.16, 0.5]} tone="leather" />
        <Box
          at={[0, 0.72, -1.24]}
          size={[1.26, 0.56, 0.13]}
          rotation={[-0.38, 0, 0]}
          tone="leather"
        />
      </>
    ),
    "seat-bolts": () => (
      <BothSides>
        {seatBolts.map((at) => (
          <Cylinder
            key={at.join()}
            at={at}
            radius={0.013}
            length={0.03}
            tone="brass"
          />
        ))}
      </BothSides>
    ),
    "air-vents": () => (
      <>
        {[0.08, -0.08].map((x) => (
          <Vent key={x} at={[x, 0.82, 0.42]} />
        ))}
        <BothSides>
          <Vent at={[0.62, 0.83, 0.44]} />
        </BothSides>
      </>
    ),
    "door-trim": () => (
      <BothSides>
        <Box
          at={[0.745, 0.79, 0.12]}
          size={[0.012, 0.045, 0.8]}
          rotation={[0.05, 0, 0]}
          tone="aluminium"
        />
        <Box
          at={[0.745, 0.82, -0.78]}
          size={[0.012, 0.045, 0.6]}
          rotation={[0.04, 0, 0]}
          tone="aluminium"
        />
      </BothSides>
    ),
    "door-switches": () => (
      <BothSides>
        <Box at={[0.71, 0.7, 0.26]} size={[0.06, 0.02, 0.15]} tone="plastic" />
        <Box at={[0.71, 0.72, -0.7]} size={[0.05, 0.02, 0.06]} tone="plastic" />
      </BothSides>
    ),
    "steering-wheel": () => (
      <group position={[SEAT_X, 0.79, 0.2]} rotation={[0.42, 0, 0]}>
        <Ring at={[0, 0, 0]} radius={0.18} thickness={0.015} tone="leather" />
        <Cylinder
          at={[0, -0.01, 0.01]}
          radius={0.062}
          length={0.04}
          axis="z"
          tone="plastic"
        />
        <Rod
          from={[-0.17, 0, 0]}
          to={[0.17, 0, 0]}
          radius={0.013}
          tone="plastic"
        />
        <Rod
          from={[0, 0, 0]}
          to={[0, -0.17, 0]}
          radius={0.016}
          tone="plastic"
        />
      </group>
    ),
    "cruise-control": () => (
      <Rod
        from={[0.43, 0.8, 0.3]}
        to={[0.55, 0.83, 0.27]}
        radius={0.009}
        tone="plastic"
      />
    ),
    "center-console": () => (
      <>
        <Box
          at={[0, 0.48, 0.02]}
          size={[0.2, 0.18, 0.75]}
          rotation={[-0.06, 0, 0]}
          tone="plastic"
        />
        <Box
          at={[0, 0.68, 0.43]}
          size={[0.25, 0.26, 0.05]}
          rotation={[-0.4, 0, 0]}
          tone="plastic"
        />
        <Box
          at={[0, 0.59, 0.2]}
          size={[0.17, 0.008, 0.3]}
          rotation={[-0.06, 0, 0]}
          radius={0.002}
          tone="aluminium"
        />
      </>
    ),
    "gear-selector": () => (
      <>
        <Cylinder
          at={[0, 0.62, 0.22]}
          radius={[0.018, 0.045]}
          length={0.06}
          tone="leather"
        />
        <Rod
          from={[0, 0.64, 0.22]}
          to={[0, 0.72, 0.21]}
          radius={0.013}
          tone="chrome"
        />
        <Cylinder
          at={[0, 0.735, 0.21]}
          radius={0.024}
          length={0.045}
          tone="chrome"
        />
      </>
    ),
    "sam-modules": () => (
      <>
        <Box at={[0.52, 0.76, 1.0]} size={[0.16, 0.07, 0.22]} tone="plastic" />
        <Box at={[-0.6, 0.62, -1.85]} size={[0.06, 0.2, 0.22]} tone="plastic" />
      </>
    ),
  },
};

function FrontSeat() {
  return (
    <>
      <Box
        at={[SEAT_X, 0.42, -0.08]}
        size={[0.5, 0.14, 0.5]}
        rotation={[-0.08, 0, 0]}
        radius={0.05}
        tone="leather"
      />
      <Box
        at={[SEAT_X, 0.73, -0.4]}
        size={[0.47, 0.6, 0.13]}
        rotation={[-0.3, 0, 0]}
        radius={0.05}
        tone="leather"
      />
      <Box
        at={[SEAT_X, 1.1, -0.53]}
        size={[0.25, 0.16, 0.09]}
        rotation={[-0.2, 0, 0]}
        radius={0.035}
        tone="leather"
      />
    </>
  );
}

function Vent({ at: [x, y, z] }: { at: Vec3 }) {
  return (
    <>
      <Box at={[x, y, z]} size={[0.12, 0.07, 0.03]} tone="plastic" />
      {[-0.02, 0, 0.02].map((offset) => (
        <Box
          key={offset}
          at={[x, y + offset, z - 0.017]}
          size={[0.1, 0.005, 0.006]}
          radius={0.001}
          tone="aluminium"
        />
      ))}
    </>
  );
}
