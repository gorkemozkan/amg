import { Box, Coil, Cylinder, Ring } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { thermostatAt } from "./layout";
import { thermostatOpening } from "./thermostat";

const VALVE_STROKE = 0.016;
const SPRING_LENGTH = 0.034;

/** Hot wax pushes the plate off its seat, against the spring. */
export function Thermostat() {
  const { temperature } = useAssembly("cooling");
  const lift = thermostatOpening(temperature) * VALVE_STROKE;
  return (
    <group position={thermostatAt}>
      <Cylinder
        at={[0, 0, 0]}
        radius={0.04}
        length={0.075}
        axis="z"
        open
        tone="housing"
      />
      <Cylinder
        at={[0, 0, 0.052]}
        radius={[0.022, 0.04]}
        length={0.03}
        axis="z"
        open
        tone="housing"
      />
      {[-0.046, 0.046].map((x) => (
        <Box
          key={x}
          at={[x, 0, 0.034]}
          size={[0.02, 0.024, 0.01]}
          tone="aluminium"
        />
      ))}
      <Ring at={[0, 0, 0.022]} radius={0.032} thickness={0.0045} tone="steel" />
      <group position={[0, 0, 0.016 - lift]}>
        <Cylinder
          at={[0, 0, 0]}
          radius={0.029}
          length={0.004}
          axis="z"
          tone="brass"
        />
        <Cylinder
          at={[0, 0, -0.018]}
          radius={0.01}
          length={0.034}
          axis="z"
          tone="brass"
        />
      </group>
      <group
        position={[0, 0, -0.022]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1, 1 - lift / SPRING_LENGTH, 1]}
      >
        <Coil
          from={[0, 0, 0]}
          to={[0, SPRING_LENGTH, 0]}
          radius={0.019}
          turns={4}
          wire={0.0018}
          tone="chrome"
        />
      </group>
      <Ring at={[0, 0, -0.024]} radius={0.019} thickness={0.003} tone="steel" />
    </group>
  );
}
