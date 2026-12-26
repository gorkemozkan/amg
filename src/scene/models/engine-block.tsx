import { Spinning } from "../close-up/motion";
import { Extrusion } from "../core/extrusion";
import { gearOutline, polarOutline } from "../core/outlines";
import { PartMaterial } from "../core/part-group";
import { Box, Cylinder, Ring, Rod, Tube, type Vec3 } from "../core/primitives";
import { ConnectingRods, Crankshaft, Pistons } from "../engine/crank-train";
import { cylinders } from "../engine/kinematics";
import { BORE_RADIUS } from "../engine/layout";
import { engineOrigin } from "./layout";
import type { SystemModel } from "./types";

const oilLinePath: Vec3[] = [
  [0.15, 0.13, 0.15],
  [0.15, 0.06, 0.1],
  [0.14, 0.03, -0.05],
  [0.14, 0.12, -0.17],
  [0.12, 0.2, -0.19],
];
const dipstickPath: Vec3[] = [
  [-0.1, -0.14, -0.06],
  [-0.15, 0.1, -0.05],
  [-0.2, 0.3, -0.05],
  [-0.21, 0.43, -0.05],
];
/** Folded filter paper seen from above. */
const pleats = polarOutline((angle) => 0.026 + 0.005 * Math.sin(angle * 24));
const pumpGear = gearOutline(11, 0.02, 0.006);
const panBoltsZ = [-0.18, -0.09, 0, 0.09, 0.18];

export const engineBlock: SystemModel<"engine-block"> = {
  origin: engineOrigin,
  parts: {
    "engine-block-housing": BlockHousing,
    crankshaft: Crankshaft,
    pistons: Pistons,
    "connecting-rods": ConnectingRods,
    "oil-pan": OilPan,
    "engine-undertray": () => (
      <>
        <Box
          at={[0, -0.225, 0.12]}
          size={[0.95, 0.01, 1.05]}
          radius={0.004}
          tone="plastic"
        />
        {[-0.3, -0.1, 0.1, 0.3].map((x) => (
          <Box
            key={x}
            at={[x, -0.217, 0.12]}
            size={[0.018, 0.012, 0.95]}
            tone="plastic"
          />
        ))}
      </>
    ),
    "oil-pump": () => (
      <>
        <Box at={[0, -0.1, 0.15]} size={[0.1, 0.05, 0.05]} tone="housing" />
        <group position={[0, -0.1, 0.182]}>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.02, 0, 0]}>
              <Spinning ratio={side * 0.9}>
                <Extrusion
                  outline={pumpGear}
                  depth={0.014}
                  hole={0.007}
                  tone="steel"
                />
              </Spinning>
            </group>
          ))}
        </group>
        <Rod
          from={[0, -0.12, 0.13]}
          to={[0, -0.172, -0.02]}
          radius={0.01}
          tone="steel"
        />
        <Cylinder
          at={[0, -0.176, -0.03]}
          radius={[0.018, 0.03]}
          length={0.016}
          tone="brass"
        />
      </>
    ),
    "oil-filter": () => (
      <>
        <group position={[0.155, 0.19, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
          <Extrusion outline={pleats} depth={0.1} hole={0.012} tone="yellow" />
        </group>
        <Cylinder
          at={[0.155, 0.185, 0.17]}
          radius={0.037}
          length={0.12}
          open
          tone="housing"
        />
        <Cylinder
          at={[0.155, 0.256, 0.17]}
          radius={0.041}
          length={0.026}
          tone="plastic"
        />
        <mesh position={[0.155, 0.274, 0.17]}>
          <cylinderGeometry args={[0.018, 0.018, 0.014, 6]} />
          <PartMaterial tone="plastic" />
        </mesh>
      </>
    ),
    "oil-line": () => (
      <>
        <Tube points={oilLinePath} radius={0.007} tone="steel" />
        {[oilLinePath[0], oilLinePath[4]].map((end) => (
          <Ring
            key={end.join()}
            at={end}
            radius={0.009}
            thickness={0.005}
            axis="x"
            tone="brass"
          />
        ))}
      </>
    ),
    "oil-dipstick": () => (
      <>
        <Tube points={dipstickPath} radius={0.005} tone="steel" />
        <Cylinder
          at={[-0.21, 0.437, -0.05]}
          radius={0.009}
          length={0.03}
          tone="rubber"
        />
        <Ring
          at={[-0.21, 0.465, -0.05]}
          radius={0.013}
          thickness={0.005}
          tone="yellow"
        />
      </>
    ),
    "engine-oil": () => (
      <Box
        at={[0, -0.163, -0.05]}
        size={[0.205, 0.055, 0.265]}
        radius={0.01}
        tone="oil"
      />
    ),
  },
};

function BlockHousing() {
  return (
    <>
      <Box at={[0, 0.005, 0]} size={[0.25, 0.13, 0.43]} tone="housing" />
      <Box at={[0, 0.155, 0]} size={[0.2, 0.17, 0.43]} tone="housing" />
      {cylinders.map(({ number, z }) => (
        <Cylinder
          key={number}
          at={[0, 0.17, z]}
          radius={BORE_RADIUS}
          length={0.145}
          open
          tone="housing"
        />
      ))}
      {[-0.135, -0.045, 0.045, 0.135].flatMap((z) =>
        [-1, 1].map((side) => (
          <Box
            key={`${z}${side}`}
            at={[side * 0.103, 0.15, z]}
            size={[0.01, 0.14, 0.014]}
            tone="housing"
          />
        )),
      )}
      {[0.18, 0.09, 0, -0.09, -0.18].map((z) => (
        <Box
          key={z}
          at={[0, -0.038, z]}
          size={[0.1, 0.022, 0.02]}
          tone="iron"
        />
      ))}
      <Ring
        at={[0, 0.02, -0.222]}
        radius={0.165}
        thickness={0.012}
        tone="housing"
      />
      <Box at={[0, 0.17, 0.262]} size={[0.27, 0.42, 0.01]} tone="housing" />
    </>
  );
}

function OilPan() {
  return (
    <>
      <Box at={[0, -0.066, 0]} size={[0.265, 0.012, 0.44]} tone="housing" />
      <Box at={[0, -0.1, 0]} size={[0.24, 0.06, 0.41]} tone="housing" />
      <Box at={[0, -0.16, -0.05]} size={[0.22, 0.09, 0.28]} tone="housing" />
      {panBoltsZ.flatMap((z) =>
        [-0.127, 0.127].map((x) => (
          <Cylinder
            key={`${x}${z}`}
            at={[x, -0.074, z]}
            radius={0.0055}
            length={0.01}
            tone="chrome"
          />
        )),
      )}
      <Cylinder
        at={[0.06, -0.207, -0.12]}
        radius={0.011}
        length={0.012}
        tone="brass"
      />
    </>
  );
}
