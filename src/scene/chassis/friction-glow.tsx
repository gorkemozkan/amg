import { AdditiveBlending, DoubleSide } from "three";
import { powerColor } from "../close-up/flow-colors";
import { FacingX } from "../core/along";
import { useAssembly } from "../core/scene-context";
import { DISC_X } from "./brake-parts";
import { corners } from "./road";
import { WheelCorner } from "./wheel-corner";

const HALF_ANGLE = 0.62;

/** Heat where the pads rub on the turning discs. */
export function FrictionGlow() {
  const { brake, isRunning } = useAssembly("chassis");
  if (!isRunning || brake === 0) return null;
  return corners.map((corner) => {
    const padsAt = corner.axle === "front" ? 0 : Math.PI;
    return (
      <WheelCorner key={corner.axle + corner.side} corner={corner}>
        <FacingX x={DISC_X}>
          <mesh raycast={() => null} renderOrder={10}>
            <ringGeometry
              args={[0.078, 0.15, 32, 1, padsAt - HALF_ANGLE, HALF_ANGLE * 2]}
            />
            <meshBasicMaterial
              color={powerColor}
              transparent
              opacity={brake * 0.75}
              blending={AdditiveBlending}
              depthTest={false}
              depthWrite={false}
              side={DoubleSide}
            />
          </mesh>
        </FacingX>
      </WheelCorner>
    );
  });
}
