import { PartMaterial } from "../core/part-group";
import { Box, Cylinder, Ring, Rod, Tube, type Vec3 } from "../core/primitives";
import { cylinders } from "../engine/kinematics";
import { engineOrigin } from "./layout";
import type { SystemModel } from "./types";

const gasPath: Vec3[] = [
  [-0.27, 0.34, 0.5],
  [-0.16, 0.4, 0.34],
  [0.1, 0.46, 0.24],
  [0.17, 0.4, 0.14],
  [0.17, 0.36, -0.14],
];
const RAIL_X = 0.15;
const RAIL_Y = 0.352;

export const ignitionFuel: SystemModel<"ignition-fuel"> = {
  origin: engineOrigin,
  parts: {
    "ignition-coils": () =>
      cylinders.map(({ number, z }) => (
        <group key={number}>
          <Box at={[0, 0.4, z]} size={[0.046, 0.024, 0.05]} tone="plastic" />
          <Box at={[-0.03, 0.4, z]} size={[0.02, 0.016, 0.022]} tone="rubber" />
          <Cylinder
            at={[0, 0.363, z]}
            radius={0.0115}
            length={0.06}
            tone="rubber"
          />
          <Cylinder
            at={[0.014, 0.413, z + 0.017]}
            radius={0.004}
            length={0.006}
            tone="chrome"
          />
        </group>
      )),
    "spark-plugs": () =>
      cylinders.map(({ number, z }) => (
        <group key={number} position={[0, 0, z]}>
          <SparkPlug />
        </group>
      )),
    "fuel-injectors": () =>
      cylinders.map(({ number, z }) => (
        <group key={number}>
          <Rod
            from={[0.108, 0.296, z + 0.018]}
            to={[0.13, 0.324, z + 0.018]}
            radius={0.0055}
            tone="chrome"
          />
          <Rod
            from={[0.122, 0.314, z + 0.018]}
            to={[0.144, 0.343, z + 0.018]}
            radius={0.009}
            tone="blue"
          />
          <Box
            at={[0.15, 0.326, z + 0.018]}
            size={[0.022, 0.014, 0.014]}
            rotation={[0, 0, -0.65]}
            tone="plastic"
          />
        </group>
      )),
    "fuel-rail": () => (
      <>
        <Rod
          from={[RAIL_X, RAIL_Y, -0.17]}
          to={[RAIL_X, RAIL_Y, 0.19]}
          radius={0.01}
          tone="chrome"
        />
        {cylinders.map(({ number, z }) => (
          <Ring
            key={number}
            at={[RAIL_X, RAIL_Y, z + 0.018]}
            radius={0.01}
            thickness={0.003}
            tone="steel"
          />
        ))}
        <Cylinder
          at={[RAIL_X, RAIL_Y + 0.014, 0.17]}
          radius={0.005}
          length={0.016}
          tone="rubber"
        />
      </>
    ),
    "lpg-system": () => (
      <>
        <Cylinder
          at={[-0.3, 0.33, 0.52]}
          radius={0.05}
          length={0.045}
          axis="x"
          tone="aluminium"
        />
        <Cylinder
          at={[-0.3, 0.41, 0.52]}
          radius={0.018}
          length={0.05}
          tone="blue"
        />
        <Tube points={gasPath} radius={0.007} tone="rubber" />
      </>
    ),
  },
};

/** From the terminal down: ceramic ribs, hexagon, thread and electrodes. */
function SparkPlug() {
  return (
    <>
      <Cylinder at={[0, 0.336, 0]} radius={0.003} length={0.01} tone="chrome" />
      <Cylinder
        at={[0, 0.318, 0]}
        radius={0.0055}
        length={0.028}
        tone="paint"
      />
      {[0.312, 0.317, 0.322, 0.327].map((y) => (
        <Ring
          key={y}
          at={[0, y, 0]}
          radius={0.0055}
          thickness={0.0009}
          axis="y"
          tone="paint"
        />
      ))}
      <mesh position={[0, 0.297, 0]}>
        <cylinderGeometry args={[0.0105, 0.0105, 0.014, 6]} />
        <PartMaterial tone="chrome" />
      </mesh>
      <Cylinder at={[0, 0.27, 0]} radius={0.0065} length={0.04} tone="steel" />
      {[0.256, 0.262, 0.268, 0.274, 0.28].map((y) => (
        <Ring
          key={y}
          at={[0, y, 0]}
          radius={0.0065}
          thickness={0.0009}
          axis="y"
          tone="steel"
        />
      ))}
      <Cylinder
        at={[0, 0.248, 0]}
        radius={0.0012}
        length={0.006}
        tone="brass"
      />
      <Box
        at={[0.002, 0.2425, 0]}
        size={[0.008, 0.0014, 0.003]}
        radius={0.0005}
        tone="steel"
      />
    </>
  );
}
