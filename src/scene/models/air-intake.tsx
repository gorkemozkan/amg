import { useMemo } from "react";
import { CatmullRomCurve3, Quaternion, Vector3 } from "three";
import { PartMaterial } from "../core/part-group";
import { Box, Cylinder, Ring, Tube, type Vec3 } from "../core/primitives";
import { cylinders } from "../engine/kinematics";
import {
  intakeRunner,
  pressureHose,
  snorkel,
  throttleHose,
} from "../engine/layout";
import { Supercharger } from "../engine/supercharger";
import { engineOrigin } from "./layout";
import type { SystemModel } from "./types";

const breatherPath: Vec3[] = [
  [0.02, 0.4, -0.2],
  [0.09, 0.42, -0.23],
  [0.16, 0.36, -0.23],
  [0.19, 0.28, -0.2],
];

export const airIntake: SystemModel<"air-intake"> = {
  origin: engineOrigin,
  parts: {
    "air-filter": AirFilter,
    supercharger: Supercharger,
    intercooler: Intercooler,
    "throttle-body": () => (
      <>
        <Ring
          at={[0.2, 0.24, -0.245]}
          radius={0.034}
          thickness={0.006}
          tone="aluminium"
        />
        <Cylinder
          at={[0.2, 0.24, -0.235]}
          radius={0.034}
          length={0.05}
          axis="z"
          open
          tone="aluminium"
        />
        <group position={[0.2, 0.24, -0.245]} rotation={[0.9, 0, 0]}>
          <Cylinder
            at={[0, 0, 0]}
            radius={0.031}
            length={0.002}
            axis="z"
            tone="brass"
          />
        </group>
        <Cylinder
          at={[0.2, 0.24, -0.245]}
          radius={0.004}
          length={0.09}
          axis="x"
          tone="steel"
        />
        <Box
          at={[0.2, 0.294, -0.24]}
          size={[0.06, 0.036, 0.05]}
          tone="plastic"
        />
      </>
    ),
    "intake-manifold": () => (
      <>
        <Cylinder
          at={[0.2, 0.24, -0.02]}
          radius={0.031}
          length={0.38}
          axis="z"
          tone="plastic"
        />
        {cylinders.map(({ number, z }) => (
          <group key={number}>
            <Tube points={intakeRunner(z)} radius={0.02} tone="plastic" />
            <Box
              at={[0.114, 0.281, z]}
              size={[0.01, 0.054, 0.066]}
              rotation={[0, 0, -0.25]}
              tone="plastic"
            />
          </group>
        ))}
      </>
    ),
    "pcv-system": () => (
      <>
        <Cylinder
          at={[0.02, 0.4, -0.2]}
          radius={0.02}
          length={0.028}
          tone="plastic"
        />
        <Tube points={breatherPath} radius={0.008} tone="rubber" />
      </>
    ),
  },
};

/** An L-shaped box beside the engine, fed from the front through bellows. */
function AirFilter() {
  return (
    <>
      <Box at={[0.29, 0.38, -0.05]} size={[0.17, 0.12, 0.24]} tone="plastic" />
      <Box at={[0.3, 0.37, 0.12]} size={[0.21, 0.11, 0.12]} tone="plastic" />
      <Box at={[0.3, 0.355, 0.2]} size={[0.14, 0.08, 0.08]} tone="plastic" />
      <Box
        at={[0.29, 0.442, -0.06]}
        size={[0.006, 0.006, 0.22]}
        tone="rubber"
      />
      <Box
        at={[0.235, 0.442, -0.13]}
        size={[0.026, 0.003, 0.04]}
        radius={0.001}
        tone="yellow"
      />
      <Cylinder
        at={[0.29, 0.37, -0.2]}
        radius={0.036}
        length={0.07}
        axis="z"
        tone="plastic"
      />
      <Tube points={snorkel} radius={0.036} tone="plastic" />
      <Bellows points={snorkel} radius={0.037} from={0.3} to={0.72} />
    </>
  );
}

type BellowsProps = {
  points: Vec3[];
  radius: number;
  from: number;
  to: number;
};

function Bellows({ points, radius, from, to }: BellowsProps) {
  const folds = useMemo(() => {
    const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
    const forward = new Vector3(0, 0, 1);
    return Array.from({ length: 16 }, (_, index) => {
      const share = from + ((to - from) * index) / 15;
      return {
        share,
        position: curve.getPointAt(share),
        rotation: new Quaternion().setFromUnitVectors(
          forward,
          curve.getTangentAt(share),
        ),
      };
    });
  }, [points, from, to]);
  return folds.map(({ share, position, rotation }) => (
    <mesh key={share} position={position} quaternion={rotation}>
      <torusGeometry args={[radius, 0.005, 8, 32]} />
      <PartMaterial tone="rubber" />
    </mesh>
  ));
}

function Intercooler() {
  return (
    <>
      <Box at={[0, -0.02, 0.86]} size={[0.5, 0.13, 0.04]} tone="aluminium" />
      {[-0.06, -0.04, -0.02, 0, 0.02].map((y) => (
        <Box
          key={y}
          at={[0, y, 0.882]}
          size={[0.49, 0.006, 0.008]}
          radius={0.002}
          tone="iron"
        />
      ))}
      {[0.27, -0.27].map((x) => (
        <Box
          key={x}
          at={[x, -0.02, 0.86]}
          size={[0.05, 0.14, 0.055]}
          tone="plastic"
        />
      ))}
      <Tube points={pressureHose} radius={0.024} tone="rubber" />
      <Tube points={throttleHose} radius={0.024} tone="rubber" />
    </>
  );
}
