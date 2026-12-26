import { useMemo } from "react";
import { ExtrudeGeometry, Path, Shape } from "three";
import type { Outline } from "./outlines";
import { PartMaterial } from "./part-group";
import type { Vec3 } from "./primitives";
import type { ToneName } from "./tones";

type ExtrusionProps = {
  /** Drawn in the x-y plane. Keep it stable between renders. */
  outline: Outline;
  at?: Vec3;
  depth: number;
  rotation?: Vec3;
  /** A hole in the middle: the radius of a round one, or its outline. */
  hole?: number | Outline;
  tone: ToneName;
};

/** A flat outline given a thickness along z, centred on `at`. */
export function Extrusion({
  outline,
  at,
  depth,
  rotation,
  hole,
  tone,
}: ExtrusionProps) {
  const geometry = useMemo(() => {
    const shape = trace(new Shape(), outline);
    if (typeof hole === "number") {
      shape.holes.push(new Path().absarc(0, 0, hole, 0, Math.PI * 2));
    } else if (hole) {
      shape.holes.push(trace(new Path(), hole));
    }
    return new ExtrudeGeometry(shape, { depth, bevelEnabled: false }).translate(
      0,
      0,
      -depth / 2,
    );
  }, [outline, depth, hole]);
  return (
    <mesh position={at} rotation={rotation} geometry={geometry}>
      <PartMaterial tone={tone} />
    </mesh>
  );
}

function trace<T extends Path>(path: T, outline: Outline): T {
  outline.forEach(([x, y], index) => {
    if (index === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  });
  path.closePath();
  return path;
}
