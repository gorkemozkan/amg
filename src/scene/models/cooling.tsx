import {
  heaterReturn,
  heaterSupply,
  lowerHose,
  refillHose,
  upperHose,
  ventHose,
} from "../cooling/layout";
import { Radiator } from "../cooling/radiator";
import { Thermostat } from "../cooling/thermostat-valve";
import { WaterPump } from "../cooling/water-pump";
import { Box, Cylinder, Ring, Rod, Tube } from "../core/primitives";
import { cylinders } from "../engine/kinematics";
import { engineOrigin } from "./layout";
import type { SystemModel } from "./types";

const hoses = [
  { points: upperHose, radius: 0.018 },
  { points: lowerHose, radius: 0.018 },
  { points: heaterSupply, radius: 0.01 },
  { points: heaterReturn, radius: 0.01 },
  { points: ventHose, radius: 0.006 },
  { points: refillHose, radius: 0.009 },
];
const heaterFins = Array.from({ length: 24 }, (_, i) => (i - 11.5) * 0.0098);
const filterFolds = Array.from({ length: 20 }, (_, i) => (i - 9.5) * 0.0105);

export const cooling: SystemModel<"cooling"> = {
  parts: {
    radiator: Radiator,
    "expansion-tank": ExpansionTank,
    "water-pump": WaterPump,
    thermostat: Thermostat,
    "heater-core": HeaterCore,
    coolant: Coolant,
    "cabin-filter": () => (
      <group position={[-0.32, 0.72, 0.5]} rotation={[-0.2, 0, 0]}>
        {filterFolds.map((x, index) => (
          <Box
            key={x}
            at={[x, 0, 0]}
            size={[0.0135, 0.0025, 0.19]}
            rotation={[0, 0, index % 2 === 0 ? 1.05 : -1.05]}
            radius={0.0008}
            tone="paint"
          />
        ))}
        {[-0.112, 0.112].map((x) => (
          <Box
            key={x}
            at={[x, 0, 0]}
            size={[0.008, 0.03, 0.2]}
            tone="plastic"
          />
        ))}
      </group>
    ),
  },
};

function ExpansionTank() {
  return (
    <>
      <Box
        at={[-0.5, 0.705, 1.42]}
        size={[0.15, 0.14, 0.22]}
        radius={0.03}
        tone="plastic"
      />
      <Box
        at={[-0.5, 0.712, 1.42]}
        size={[0.158, 0.008, 0.228]}
        tone="plastic"
      />
      <Cylinder
        at={[-0.5, 0.785, 1.46]}
        radius={0.032}
        length={0.02}
        tone="plastic"
      />
      <Cylinder
        at={[-0.5, 0.803, 1.46]}
        radius={0.028}
        length={0.026}
        tone="rubber"
      />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <Box
          key={index}
          at={[
            -0.5 + Math.cos((index * Math.PI) / 3) * 0.028,
            0.803,
            1.46 + Math.sin((index * Math.PI) / 3) * 0.028,
          ]}
          size={[0.007, 0.022, 0.007]}
          tone="rubber"
        />
      ))}
      <Box at={[-0.5, 0.63, 1.38]} size={[0.03, 0.02, 0.03]} tone="blue" />
    </>
  );
}

function HeaterCore() {
  return (
    <group position={[0, 0.68, 0.55]} rotation={[-0.35, 0, 0]}>
      <Box at={[0, 0, 0]} size={[0.24, 0.16, 0.014]} tone="iron" />
      {heaterFins.map((x) => (
        <Box
          key={x}
          at={[x, 0, 0]}
          size={[0.0015, 0.16, 0.032]}
          radius={0.0005}
          tone="aluminium"
        />
      ))}
      {[-0.128, 0.128].map((x) => (
        <Box
          key={x}
          at={[x, 0, 0]}
          size={[0.022, 0.18, 0.038]}
          tone="aluminium"
        />
      ))}
      <Rod
        from={[-0.12, 0.03, 0]}
        to={[-0.12, 0.022, 0.06]}
        radius={0.011}
        tone="steel"
      />
      <Rod
        from={[-0.08, -0.06, 0]}
        to={[-0.072, -0.056, 0.06]}
        radius={0.011}
        tone="steel"
      />
    </group>
  );
}

/** Drawn as the liquid itself: in the hoses, around the cylinders, in the tank. */
function Coolant() {
  return (
    <>
      {hoses.map(({ points, radius }) => (
        <group key={points[0].join()}>
          <Tube points={points} radius={radius} tone="coolant" />
          {[points[0], points[points.length - 1]].map((end) => (
            <Ring
              key={end.join()}
              at={end}
              radius={radius + 0.001}
              thickness={0.003}
              tone="chrome"
            />
          ))}
        </group>
      ))}
      <group position={engineOrigin}>
        {cylinders.map(({ number, z }) => (
          <Cylinder
            key={number}
            at={[0, 0.18, z]}
            radius={0.0465}
            length={0.115}
            open
            tone="coolant"
          />
        ))}
      </group>
      <Box at={[-0.5, 0.685, 1.42]} size={[0.13, 0.085, 0.2]} tone="coolant" />
    </>
  );
}
