import { type ReactNode, useMemo } from "react";
import { Euler, Matrix4, Vector3 } from "three";
import type { Vec3 } from "../core/primitives";
import { skinNormal } from "./skin";

const UP = new Vector3(0, 1, 0);
/** On level panels the top of a badge points to the back of the car. */
const BACKWARDS = new Vector3(0, 0, -1);

type OnSkinProps = {
  at: Vec3;
  /** Metres above the skin. */
  lift?: number;
  children: ReactNode;
};

/** Turns its children, drawn facing +z, to lie flat on the skin. */
export function OnSkin({ at, lift = 0, children }: OnSkinProps) {
  const { position, rotation } = useMemo(() => {
    const normal = new Vector3(...skinNormal(at));
    const top = normal.y > 0.8 ? BACKWARDS : UP;
    const across = new Vector3().crossVectors(top, normal).normalize();
    const upright = new Vector3().crossVectors(normal, across);
    return {
      position: new Vector3(...at).addScaledVector(normal, lift),
      rotation: new Euler().setFromRotationMatrix(
        new Matrix4().makeBasis(across, upright, normal),
      ),
    };
  }, [at, lift]);
  return (
    <group position={position} rotation={rotation}>
      {children}
    </group>
  );
}
