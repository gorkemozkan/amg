import { Extrusion } from "../core/extrusion";
import type { Outline } from "../core/outlines";
import { Cylinder, Ring, type Vec3 } from "../core/primitives";
import type { ToneName } from "../core/tones";

/** Three long points with narrow valleys between them. */
const points: Outline = Array.from({ length: 6 }, (_, index) => {
  const angle = Math.PI / 2 + (index * Math.PI) / 3;
  const radius = index % 2 === 0 ? 0.97 : 0.16;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;
});

type StarProps = {
  at: Vec3;
  radius: number;
  rotation?: Vec3;
  /** Fills the ring behind the star. */
  back?: ToneName;
};

export function Star({ at, radius, rotation, back }: StarProps) {
  return (
    <group position={at} rotation={rotation} scale={radius}>
      {back && (
        <Cylinder
          at={[0, 0, -0.06]}
          radius={1}
          length={0.1}
          axis="z"
          tone={back}
        />
      )}
      <Ring at={[0, 0, 0]} radius={1} thickness={0.075} tone="chrome" />
      <Extrusion outline={points} depth={0.12} tone="chrome" />
    </group>
  );
}
