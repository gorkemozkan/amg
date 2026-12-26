import { useCallback } from "react";
import { signedPower } from "../core/curve";
import { Surface, type Vec3 } from "../core/primitives";
import type { ToneName } from "../core/tones";

type PadProps = {
  at: Vec3;
  size: Vec3;
  rotation?: Vec3;
  /** 0.2 is nearly a box, 1 is an ellipsoid. */
  softness?: number;
  /** How much narrower the top is than the bottom, from 0 to 1. */
  taper?: number;
  tone: ToneName;
};

/** A stuffed shape: cushions, armrests and soft covers. */
export function Pad({
  at,
  size,
  rotation,
  softness = 0.4,
  taper = 0,
  tone,
}: PadProps) {
  const [width, height, depth] = size;
  const shape = useCallback(
    (u: number, v: number): Vec3 => {
      const around = u * Math.PI * 2;
      const up = (v - 0.5) * Math.PI;
      const reach = Math.cos(up) ** softness / 2;
      const y = signedPower(Math.sin(up), softness) / 2;
      const narrowing = 1 - taper * (y + 0.5);
      return [
        signedPower(Math.cos(around), softness) * reach * width * narrowing,
        y * height,
        signedPower(Math.sin(around), softness) * reach * depth,
      ];
    },
    [width, height, depth, softness, taper],
  );
  return (
    <group position={at} rotation={rotation}>
      <Surface shape={shape} segments={[40, 20]} tone={tone} />
    </group>
  );
}
