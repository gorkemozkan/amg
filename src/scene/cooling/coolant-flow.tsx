import { Color } from "three";
import { coolantColors } from "../close-up/flow-colors";
import { FlowStream } from "../close-up/flow-stream";
import type { Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import {
  heaterReturn,
  heaterSupply,
  lowerHose,
  pumpAt,
  refillHose,
  thermostatAt,
  upperHose,
  ventHose,
} from "./layout";
import { thermostatOpening, warmth } from "./thermostat";

/** Past the cylinders to the back and forward again through the head. */
const throughEngine: Vec3[] = [
  pumpAt,
  [-0.07, 0.47, 1.38],
  [-0.07, 0.47, 1.05],
  [-0.03, 0.58, 1.0],
  [0, 0.65, 1.06],
  [0, 0.65, 1.38],
  thermostatAt,
];
/** The short way back to the pump while the thermostat is shut. */
const bypass: Vec3[] = [thermostatAt, [-0.06, 0.56, 1.48], pumpAt];
const throughHeater: Vec3[] = [
  ...heaterSupply,
  [-0.1, 0.71, 0.55],
  [0.1, 0.71, 0.55],
  [0.1, 0.65, 0.56],
  ...heaterReturn,
];
const throughRadiator = [0.62, 0.5, 0.38].map((y): Vec3[] => [
  [0.31, 0.6, 1.97],
  [0.27, y, 1.97],
  [-0.27, y, 1.97],
  [-0.31, 0.4, 1.97],
]);

function mix(share: number): string {
  const { cold, hot } = coolantColors;
  return `#${new Color(cold).lerp(new Color(hot), share).getHexString()}`;
}

export function CoolantFlow() {
  const { temperature } = useAssembly("cooling");
  const opening = thermostatOpening(temperature);
  const engineColor = mix(warmth(temperature));
  const cooledColor = mix(warmth(temperature) * 0.3);
  return (
    <>
      <FlowStream points={throughEngine} color={engineColor} />
      <FlowStream points={throughHeater} color={engineColor} size={0.0045} />
      <FlowStream
        points={bypass}
        color={engineColor}
        spacing={0.018}
        strength={() => 1 - opening * 0.8}
      />
      {opening > 0 && (
        <>
          <FlowStream
            points={upperHose}
            color={engineColor}
            strength={() => opening}
          />
          {throughRadiator.map((points) => (
            <FlowStream
              key={points[1][1]}
              points={points}
              color={mix(warmth(temperature) * 0.6)}
              size={0.0045}
              strength={() => opening}
            />
          ))}
          <FlowStream
            points={lowerHose}
            color={cooledColor}
            strength={() => opening}
          />
          {[ventHose, refillHose].map((points) => (
            <FlowStream
              key={points[0].join()}
              points={points}
              color={cooledColor}
              size={0.0035}
              strength={() => opening}
            />
          ))}
        </>
      )}
    </>
  );
}
