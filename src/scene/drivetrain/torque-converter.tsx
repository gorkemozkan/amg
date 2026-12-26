import { Spinning } from "../close-up/motion";
import { circlePoints } from "../core/along";
import { Box, Cylinder, Ring, Surface, type Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { isConverterLocked } from "./gearbox";
import { SHAFT_Y } from "./layout";

const CENTRE_Z = 0.89;
const RING_RADIUS = 0.083;
const RING_THICKNESS = 0.042;
/** Oil lets the pump side run ahead until the lock-up clutch closes. */
const SLIPPING = 1.15;

/** Half of a hollow ring; the two halves face each other. */
const shell =
  (side: 1 | -1) =>
  (u: number, v: number): Vec3 => {
    const around = v * Math.PI * 2;
    const across = u * Math.PI;
    const radius = RING_RADIUS + Math.cos(across) * RING_THICKNESS;
    return [
      Math.cos(around) * radius,
      Math.sin(around) * radius,
      side * Math.sin(across) * RING_THICKNESS,
    ];
  };
const engineShell = shell(1);
const gearboxShell = shell(-1);

export function TorqueConverter() {
  const { gear } = useAssembly("drivetrain");
  const isLocked = isConverterLocked(gear);
  return (
    <group position={[0, SHAFT_Y, CENTRE_Z]}>
      <Spinning ratio={isLocked ? 1 : SLIPPING}>
        <Surface shape={engineShell} segments={[12, 48]} tone="housing" />
        <Surface shape={gearboxShell} segments={[12, 48]} tone="housing" />
        <Blades count={24} z={-0.018} tilt={0.35} tone="aluminium" />
        <Cylinder
          at={[0, 0, 0.056]}
          radius={0.05}
          length={0.008}
          axis="z"
          tone="steel"
        />
        {circlePoints(6, 0.112).map(([x, y]) => (
          <Cylinder
            key={`${x}${y}`}
            at={[x, y, 0.036]}
            radius={0.008}
            length={0.022}
            axis="z"
            tone="steel"
          />
        ))}
      </Spinning>
      <Spinning ratio={1}>
        <Blades count={27} z={0.018} tilt={-0.35} tone="brass" />
        <Cylinder
          at={[0, 0, 0.01]}
          radius={0.024}
          length={0.05}
          axis="z"
          tone="steel"
        />
        <Ring
          at={[0, 0, isLocked ? 0.05 : 0.044]}
          radius={0.036}
          thickness={0.0045}
          tone={isLocked ? "yellow" : "iron"}
        />
      </Spinning>
      {/* The stator only redirects the oil, so it stands still. */}
      {circlePoints(10, 0.042).map(([x, y], index) => (
        <group
          key={`${x}${y}`}
          position={[x, y, 0]}
          rotation={[0, 0, (index / 10) * Math.PI * 2]}
        >
          <Box
            at={[0, 0, 0]}
            size={[0.02, 0.003, 0.018]}
            rotation={[0.7, 0, 0]}
            tone="blue"
          />
        </group>
      ))}
    </group>
  );
}

type BladesProps = {
  count: number;
  z: number;
  tilt: number;
  tone: "aluminium" | "brass";
};

function Blades({ count, z, tilt, tone }: BladesProps) {
  return circlePoints(count, RING_RADIUS).map(([x, y], index) => (
    <group
      key={`${x}${y}`}
      position={[x, y, z]}
      rotation={[0, 0, (index / count) * Math.PI * 2]}
    >
      <Box
        at={[0, 0, 0]}
        size={[0.056, 0.0018, 0.024]}
        rotation={[tilt, 0, 0]}
        radius={0.0005}
        tone={tone}
      />
    </group>
  ));
}
