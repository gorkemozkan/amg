import { Along } from "../core/along";
import { Cylinder, Ring, Rod } from "../core/primitives";
import { catalystFrom, catalystTo } from "./layout";

const LENGTH = Math.hypot(
  ...catalystFrom.map((value, index) => value - catalystTo[index]),
);
const RADIUS = 0.058;
const CHANNEL = 0.0088;
const blocksAt = [0.09, 0.16];

/** Centres of the channels, packed like a honeycomb. */
const channels = Array.from({ length: 7 }, (_, row) => row - 3).flatMap((row) =>
  Array.from({ length: 7 }, (_, column) => column - 3)
    .map((column) => ({
      x: (column + (row % 2 === 0 ? 0 : 0.5)) * CHANNEL * 2,
      z: row * CHANNEL * 1.74,
    }))
    .filter(({ x, z }) => Math.hypot(x, z) < RADIUS - CHANNEL - 0.002),
);

export function CatalyticConverter() {
  return (
    <Along from={catalystFrom} to={catalystTo}>
      <Cylinder
        at={[0, LENGTH / 2, 0]}
        radius={RADIUS}
        length={0.16}
        open
        tone="housing"
      />
      <Cylinder
        at={[0, 0.028, 0]}
        radius={[RADIUS, 0.034]}
        length={0.036}
        open
        tone="steel"
      />
      <Cylinder
        at={[0, LENGTH - 0.028, 0]}
        radius={[0.03, RADIUS]}
        length={0.036}
        open
        tone="steel"
      />
      {blocksAt.map((y) =>
        channels.map(({ x, z }) => (
          <Cylinder
            key={`${x}${z}`}
            at={[x, y, z]}
            radius={CHANNEL}
            length={0.058}
            open
            tone="brass"
          />
        )),
      )}
      {[0.046, LENGTH - 0.046].map((y) => (
        <Ring
          key={y}
          at={[0, y, 0]}
          radius={RADIUS}
          thickness={0.004}
          axis="y"
          tone="steel"
        />
      ))}
      <OxygenSensor y={0.022} />
      <OxygenSensor y={LENGTH - 0.022} />
    </Along>
  );
}

/** One before and one after the catalyst, to compare the gas. */
function OxygenSensor({ y }: { y: number }) {
  return (
    <>
      <Rod
        from={[-0.034, y, 0]}
        to={[-0.074, y, 0]}
        radius={0.009}
        tone="chrome"
      />
      <Rod
        from={[-0.074, y, 0]}
        to={[-0.094, y, 0]}
        radius={0.0065}
        tone="steel"
      />
      <Rod
        from={[-0.094, y, 0]}
        to={[-0.13, y - 0.02, 0.02]}
        radius={0.003}
        tone="rubber"
      />
    </>
  );
}
