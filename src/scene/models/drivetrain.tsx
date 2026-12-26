import {
  BothSides,
  Box,
  Cylinder,
  Ring,
  Tube,
  type Vec3,
} from "../core/primitives";
import { TransmissionClutches } from "../drivetrain/clutches";
import { Driveshaft } from "../drivetrain/driveshaft";
import { SHAFT_Y } from "../drivetrain/layout";
import { PlanetaryGears } from "../drivetrain/planetary-gears";
import { AxleShafts, Differential } from "../drivetrain/rear-axle";
import { TorqueConverter } from "../drivetrain/torque-converter";
import type { SystemModel } from "./types";

const mountArm: Vec3[] = [
  [0.13, 0.42, 1.24],
  [0.19, 0.38, 1.24],
  [0.25, 0.33, 1.24],
];
const solenoidsZ = [0.44, 0.49, 0.54, 0.59, 0.64, 0.69];
const panBoltsZ = [0.4, 0.5, 0.6, 0.7];

export const drivetrain: SystemModel<"drivetrain"> = {
  Casing: () => (
    <>
      <Cylinder
        at={[0, SHAFT_Y, 0.89]}
        radius={[0.17, 0.13]}
        length={0.16}
        axis="z"
        open
        tone="housing"
      />
      <Cylinder
        at={[0, SHAFT_Y, 0.56]}
        radius={0.13}
        length={0.5}
        axis="z"
        open
        tone="housing"
      />
      {[0.4, 0.52, 0.64, 0.76].map((z) => (
        <Ring
          key={z}
          at={[0, SHAFT_Y, z]}
          radius={0.131}
          thickness={0.004}
          tone="housing"
        />
      ))}
      <Cylinder
        at={[0, SHAFT_Y, 0.25]}
        radius={[0.13, 0.05]}
        length={0.12}
        axis="z"
        open
        tone="housing"
      />
    </>
  ),
  parts: {
    "torque-converter": TorqueConverter,
    "planetary-gears": PlanetaryGears,
    "transmission-clutches": TransmissionClutches,
    "valve-body": ValveBody,
    "atf-filter": () => (
      <>
        <Box at={[0, 0.187, 0.54]} size={[0.14, 0.018, 0.2]} tone="plastic" />
        {[-0.04, 0, 0.04].map((x) => (
          <Box
            key={x}
            at={[x, 0.177, 0.54]}
            size={[0.02, 0.004, 0.17]}
            radius={0.001}
            tone="yellow"
          />
        ))}
        <Cylinder
          at={[0.03, 0.203, 0.61]}
          radius={0.014}
          length={0.022}
          tone="rubber"
        />
      </>
    ),
    "atf-fluid": () => (
      <>
        <Box
          at={[0, 0.172, 0.56]}
          size={[0.22, 0.04, 0.36]}
          radius={0.008}
          tone="atf"
        />
        <Box
          at={[0, 0.172, 0.56]}
          size={[0.236, 0.052, 0.376]}
          radius={0.012}
          tone="housing"
        />
        {panBoltsZ.flatMap((z) =>
          [-0.122, 0.122].map((x) => (
            <Cylinder
              key={`${x}${z}`}
              at={[x, 0.202, z]}
              radius={0.006}
              length={0.014}
              tone="chrome"
            />
          )),
        )}
      </>
    ),
    driveshaft: Driveshaft,
    differential: Differential,
    "axle-shafts": AxleShafts,
    "engine-mounts": () => (
      <BothSides>
        <EngineMount />
      </BothSides>
    ),
    "transmission-mount": TransmissionMount,
  },
};

/** Oil channels, six solenoids and the conductor plate with its plug. */
function ValveBody() {
  return (
    <>
      <Box at={[0, 0.215, 0.56]} size={[0.2, 0.024, 0.34]} tone="aluminium" />
      {[-0.06, -0.03, 0.03, 0.06].map((x) => (
        <Box
          key={x}
          at={[x, 0.23, 0.56]}
          size={[0.009, 0.01, 0.28]}
          radius={0.002}
          tone="iron"
        />
      ))}
      <Box at={[0, 0.236, 0.56]} size={[0.1, 0.008, 0.29]} tone="blue" />
      {solenoidsZ.map((z, index) => (
        <group key={z} position={[index % 2 === 0 ? 0.078 : -0.078, 0.2, z]}>
          <Cylinder at={[0, 0, 0]} radius={0.012} length={0.034} tone="steel" />
          <Cylinder
            at={[0, -0.02, 0]}
            radius={0.0085}
            length={0.01}
            tone="brass"
          />
        </group>
      ))}
      <Cylinder
        at={[-0.12, 0.236, 0.68]}
        radius={0.018}
        length={0.05}
        axis="x"
        tone="plastic"
      />
    </>
  );
}

function EngineMount() {
  return (
    <>
      <Tube points={mountArm} radius={0.017} tone="aluminium" />
      <Cylinder
        at={[0.26, 0.336, 1.24]}
        radius={0.008}
        length={0.03}
        tone="chrome"
      />
      <Cylinder
        at={[0.26, 0.318, 1.24]}
        radius={[0.03, 0.046]}
        length={0.022}
        tone="steel"
      />
      <Cylinder
        at={[0.26, 0.288, 1.24]}
        radius={0.045}
        length={0.044}
        tone="rubber"
      />
      {[0.278, 0.296].map((y) => (
        <Ring
          key={y}
          at={[0.26, y, 1.24]}
          radius={0.044}
          thickness={0.0045}
          axis="y"
          tone="rubber"
        />
      ))}
      <Cylinder
        at={[0.26, 0.255, 1.24]}
        radius={0.052}
        length={0.022}
        tone="steel"
      />
    </>
  );
}

function TransmissionMount() {
  return (
    <>
      <Box at={[0, 0.262, 0.27]} size={[0.13, 0.012, 0.08]} tone="aluminium" />
      {[-0.035, 0.035].map((x) => (
        <group key={x}>
          <Cylinder
            at={[x, 0.236, 0.27]}
            radius={0.024}
            length={0.042}
            tone="rubber"
          />
          <Cylinder
            at={[x, 0.272, 0.27]}
            radius={0.008}
            length={0.012}
            tone="chrome"
          />
        </group>
      ))}
      <Box at={[0, 0.2, 0.27]} size={[0.56, 0.026, 0.09]} tone="steel" />
      {[-0.25, 0.25].map((x) => (
        <Cylinder
          key={x}
          at={[x, 0.217, 0.27]}
          radius={0.011}
          length={0.012}
          tone="chrome"
        />
      ))}
    </>
  );
}
