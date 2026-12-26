import { Box, type Vec3 } from "../core/primitives";
import type { ToneName } from "../core/tones";

const fuses: { z: number; tone: ToneName }[] = [
  { z: -0.08, tone: "yellow" },
  { z: -0.058, tone: "blue" },
  { z: -0.036, tone: "caliper" },
  { z: -0.014, tone: "blue" },
  { z: 0.008, tone: "yellow" },
];
const fuseRows = [-0.03, 0.03];

export function SamModules() {
  return (
    <>
      <FuseBox at={[0.52, 0.745, 1.0]} />
      <FuseBox at={[-0.6, 0.62, -1.85]} rotation={[0, 0, -Math.PI / 2]} />
    </>
  );
}

/** Drawn with the lid off, so the fuses and relays show. */
function FuseBox({ at, rotation }: { at: Vec3; rotation?: Vec3 }) {
  return (
    <group position={at} rotation={rotation}>
      <Box
        at={[0, 0, 0]}
        size={[0.17, 0.05, 0.23]}
        radius={0.008}
        tone="plastic"
      />
      <Box
        at={[0, 0.026, 0]}
        size={[0.15, 0.008, 0.21]}
        radius={0.003}
        tone="gloss"
      />
      {fuseRows.flatMap((x) =>
        fuses.map(({ z, tone }) => (
          <Box
            key={`${x}${z}`}
            at={[x, 0.036, z]}
            size={[0.034, 0.014, 0.009]}
            radius={0.002}
            tone={tone}
          />
        )),
      )}
      {[-0.045, 0, 0.045].map((x) => (
        <Box
          key={x}
          at={[x, 0.042, 0.065]}
          size={[0.034, 0.03, 0.04]}
          radius={0.004}
          tone="iron"
        />
      ))}
    </group>
  );
}
