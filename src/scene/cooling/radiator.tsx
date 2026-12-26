import { Spinning } from "../close-up/motion";
import { circlePoints } from "../core/along";
import { Extrusion } from "../core/extrusion";
import type { Outline } from "../core/outlines";
import { Box, Cylinder, Ring } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { radiatorAt } from "./layout";
import { FAN_STARTS_AT } from "./thermostat";

const rows = Array.from({ length: 13 }, (_, index) => (index - 6) * 0.029);
const fins = Array.from({ length: 44 }, (_, index) => (index - 21.5) * 0.0132);

const FAN_RADIUS = 0.17;
const FAN_Z = -0.065;
const FAN_RATIO = 2.2;
const shroud: Outline = [
  [-0.29, -0.19],
  [0.29, -0.19],
  [0.29, 0.19],
  [-0.29, 0.19],
];

export function Radiator() {
  return (
    <group position={radiatorAt}>
      <Box at={[0, 0, -0.004]} size={[0.59, 0.38, 0.012]} tone="iron" />
      {rows.map((y) => (
        <Box
          key={y}
          at={[0, y, 0.006]}
          size={[0.59, 0.006, 0.024]}
          radius={0.002}
          tone="aluminium"
        />
      ))}
      {fins.map((x) => (
        <Box
          key={x}
          at={[x, 0, 0.006]}
          size={[0.0012, 0.37, 0.018]}
          radius={0.0004}
          tone="aluminium"
        />
      ))}
      {[0.318, -0.318].map((x) => (
        <Box
          key={x}
          at={[x, 0, 0]}
          size={[0.046, 0.41, 0.046]}
          tone="plastic"
        />
      ))}
      <Neck x={0.3} y={0.12} />
      <Neck x={-0.3} y={-0.12} />
      <Fan />
    </group>
  );
}

function Neck({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Cylinder
        at={[x, y, -0.03]}
        radius={0.021}
        length={0.03}
        axis="z"
        tone="plastic"
      />
      <Ring at={[x, y, -0.04]} radius={0.021} thickness={0.003} tone="chrome" />
    </>
  );
}

function Fan() {
  const { temperature } = useAssembly("cooling");
  return (
    <group position={[0, 0, FAN_Z]}>
      <Extrusion
        outline={shroud}
        hole={FAN_RADIUS + 0.008}
        depth={0.016}
        tone="plastic"
      />
      {[0.7, 2.27, 3.84, 5.41].map((angle) => (
        <group key={angle} rotation={[0, 0, angle]}>
          <Box
            at={[0.11, 0, -0.02]}
            size={[0.14, 0.009, 0.006]}
            tone="plastic"
          />
        </group>
      ))}
      <Cylinder
        at={[0, 0, -0.024]}
        radius={0.036}
        length={0.03}
        axis="z"
        tone="steel"
      />
      <Spinning ratio={temperature >= FAN_STARTS_AT ? FAN_RATIO : 0}>
        <Cylinder
          at={[0, 0, 0]}
          radius={0.042}
          length={0.024}
          axis="z"
          tone="rubber"
        />
        {circlePoints(7, 0.104).map(([x, y], index) => (
          <group
            key={`${x}${y}`}
            position={[x, y, 0]}
            rotation={[0, 0, (index / 7) * Math.PI * 2]}
          >
            <Box
              at={[0, 0, 0]}
              size={[0.128, 0.052, 0.0035]}
              rotation={[0.5, 0, 0]}
              radius={0.0015}
              tone="plastic"
            />
          </group>
        ))}
      </Spinning>
    </group>
  );
}
