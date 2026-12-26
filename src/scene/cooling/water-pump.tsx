import { Spinning } from "../close-up/motion";
import { Extrusion } from "../core/extrusion";
import { polarOutline } from "../core/outlines";
import { Cylinder, Ring } from "../core/primitives";
import { crankPulley, waterPumpPulley } from "../engine/layout";
import { pumpAt } from "./layout";

/** Six swept vanes throw the coolant outwards. */
const impeller = polarOutline(
  (angle) => 0.024 + 0.012 * Math.max(Math.cos(angle * 6), -0.4),
);
const PULLEY_Z = 0.04;

export function WaterPump() {
  return (
    <group position={pumpAt}>
      <Cylinder
        at={[0, 0, 0]}
        radius={0.046}
        length={0.044}
        axis="z"
        open
        tone="housing"
      />
      <Ring
        at={[0, 0, 0.02]}
        radius={0.045}
        thickness={0.005}
        tone="aluminium"
      />
      <Spinning ratio={crankPulley.radius / waterPumpPulley.radius}>
        <Extrusion
          outline={impeller}
          at={[0, 0, -0.006]}
          depth={0.018}
          tone="brass"
        />
        <Cylinder
          at={[0, 0, -0.018]}
          radius={0.034}
          length={0.003}
          axis="z"
          tone="brass"
        />
        <Cylinder
          at={[0, 0, 0.022]}
          radius={0.008}
          length={0.06}
          axis="z"
          tone="chrome"
        />
        <Cylinder
          at={[0, 0, PULLEY_Z]}
          radius={waterPumpPulley.radius - 0.003}
          length={0.022}
          axis="z"
          tone="iron"
        />
        {[-0.007, 0, 0.007].map((offset) => (
          <Ring
            key={offset}
            at={[0, 0, PULLEY_Z + offset]}
            radius={waterPumpPulley.radius - 0.003}
            thickness={0.0018}
            tone="steel"
          />
        ))}
        {[0, 1, 2, 3].map((index) => (
          <Cylinder
            key={index}
            at={[
              Math.cos((index * Math.PI) / 2) * 0.026,
              Math.sin((index * Math.PI) / 2) * 0.026,
              PULLEY_Z + 0.013,
            ]}
            radius={0.0065}
            length={0.007}
            axis="z"
            tone="chrome"
          />
        ))}
      </Spinning>
    </group>
  );
}
