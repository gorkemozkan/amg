import { circlePoints } from "../core/along";
import { PartMaterial } from "../core/part-group";
import { Box, Cylinder, Ring, Rod, Tube, type Vec3 } from "../core/primitives";
import {
  frontPipe,
  rearPipe,
  resonator,
  tailPipe,
  throughMuffler,
} from "./layout";

const PIPE_RADIUS = 0.028;
/** The braided joint that lets the engine rock. */
const flexRings = Array.from({ length: 9 }, (_, index) => 0.5 - index * 0.013);
const holeRows = [-0.12, -0.06, 0, 0.06, 0.12];
const hangers: Vec3[] = [
  [-0.2, 0.2, -0.85],
  [-0.235, 0.235, -1.42],
];

export function ExhaustPipes() {
  const { z, length, radius } = resonator;
  return (
    <>
      <Tube points={frontPipe} radius={PIPE_RADIUS} tone="steel" />
      <Tube points={rearPipe} radius={PIPE_RADIUS} tone="steel" />
      {flexRings.map((ringZ) => (
        <Ring
          key={ringZ}
          at={[-0.205, 0.202, ringZ]}
          radius={0.03}
          thickness={0.0065}
          tone="aluminium"
        />
      ))}
      <Cylinder
        at={[-0.2, 0.2, z]}
        radius={radius}
        length={length}
        axis="z"
        open
        tone="housing"
      />
      {[1, -1].map((end) => (
        <Cylinder
          key={end}
          at={[-0.2, 0.2, z + (end * (length + 0.04)) / 2]}
          radius={end > 0 ? [PIPE_RADIUS, radius] : [radius, PIPE_RADIUS]}
          length={0.04}
          axis="z"
          open
          tone="steel"
        />
      ))}
      {holeRows.flatMap((row) =>
        circlePoints(8, PIPE_RADIUS).map(([x, y]) => (
          <mesh key={`${row}${x}${y}`} position={[-0.2 + x, 0.2 + y, z + row]}>
            <sphereGeometry args={[0.0048, 8, 6]} />
            <PartMaterial tone="rubber" />
          </mesh>
        )),
      )}
      <Ring
        at={[-0.2, 0.2, -0.76]}
        radius={0.03}
        thickness={0.006}
        tone="chrome"
      />
      {hangers.map((at) => (
        <Hanger key={at.join()} at={at} />
      ))}
    </>
  );
}

/** A rubber loop carries the pipe so that its shaking stays outside. */
function Hanger({ at: [x, y, z] }: { at: Vec3 }) {
  return (
    <>
      <Rod
        from={[x, y + 0.02, z]}
        to={[x, y + 0.07, z]}
        radius={0.005}
        tone="steel"
      />
      <Ring
        at={[x, y + 0.092, z]}
        radius={0.02}
        thickness={0.008}
        tone="rubber"
      />
    </>
  );
}

export function Muffler() {
  return (
    <>
      <Box
        at={[0.06, 0.295, -1.95]}
        size={[0.78, 0.17, 0.3]}
        radius={0.07}
        tone="housing"
      />
      {[-0.15, 0.19].map((x) => (
        <Box
          key={x}
          at={[x, 0.295, -1.95]}
          size={[0.005, 0.15, 0.27]}
          radius={0.002}
          tone="iron"
        />
      ))}
      <Tube points={throughMuffler} radius={0.02} tension={0.3} tone="steel" />
      {[-0.31, 0.43].map((x) => (
        <Box
          key={x}
          at={[x, 0.295, -1.95]}
          size={[0.012, 0.13, 0.25]}
          tone="steel"
        />
      ))}
      <Tube points={tailPipe} radius={0.026} tone="steel" />
      <Cylinder
        at={[0.6, 0.255, -2.27]}
        radius={0.042}
        length={0.1}
        axis="z"
        open
        tone="chrome"
      />
      <Ring
        at={[0.6, 0.255, -2.32]}
        radius={0.041}
        thickness={0.003}
        tone="chrome"
      />
      {[-0.22, 0.34].map((x) => (
        <Hanger key={x} at={[x, 0.36, -1.95]} />
      ))}
    </>
  );
}
