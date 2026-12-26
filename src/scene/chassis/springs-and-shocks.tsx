import { Vector3 } from "three";
import type { Moment } from "../close-up/motion";
import { Coil, Cylinder, Ring, type Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { eachCorner } from "./each-corner";
import { linkages, rearSpring } from "./linkage";
import { MovingBetween } from "./moving-between";
import { type Corner, wheelTravel } from "./road";
import { bodyPoint, useCarrierPoint } from "./wheel-corner";

export const ShockAbsorbers = eachCorner(({ corner }) => {
  const { bottom, top, radius, bodyLength } = linkages[corner.axle].shock;
  const lower = useCarrierPoint(corner)(bottom);
  const upper = bodyPoint(corner, top);
  return (
    <>
      <MovingBetween from={lower} to={upper}>
        <Cylinder
          at={[0, bodyLength / 2, 0]}
          radius={radius}
          length={bodyLength}
          tone="yellow"
        />
        <Cylinder
          at={[0, bodyLength, 0]}
          radius={radius + 0.003}
          length={0.014}
          tone="iron"
        />
        <Cylinder
          at={[0, 0, 0]}
          radius={radius * 0.8}
          length={0.045}
          axis="z"
          tone="rubber"
        />
      </MovingBetween>
      {/* The piston rod hangs from the body and slides into the tube. */}
      <MovingBetween from={upper} to={lower}>
        <Cylinder
          at={[0, 0.15, 0]}
          radius={radius * 0.42}
          length={0.3}
          tone="chrome"
        />
        {[0.03, 0.048, 0.066, 0.084].map((y) => (
          <Ring
            key={y}
            at={[0, y, 0]}
            radius={radius * 0.8}
            thickness={0.008}
            axis="y"
            tone="rubber"
          />
        ))}
        <Cylinder at={[0, 0, 0]} radius={0.045} length={0.022} tone="rubber" />
        <Cylinder
          at={[0, -0.014, 0]}
          radius={0.03}
          length={0.008}
          tone="steel"
        />
      </MovingBetween>
    </>
  );
});

const SEAT_ON_STRUT = 0.225;

export const CoilSprings = eachCorner(({ corner }) =>
  corner.axle === "front" ? (
    <StrutSpring corner={corner} />
  ) : (
    <RearSpring corner={corner} />
  ),
);

/** Sits on a plate around the front shock absorber. */
function StrutSpring({ corner }: { corner: Corner }) {
  const { bottom, top } = linkages.front.shock;
  const lower = useCarrierPoint(corner)(bottom);
  const upper = bodyPoint(corner, top);
  const seat = (moment: Moment): Vec3 => {
    const foot = new Vector3(...lower(moment));
    const up = new Vector3(...upper()).sub(foot).setLength(SEAT_ON_STRUT);
    return foot.add(up).toArray();
  };
  return <Spring from={seat} to={upper} length={0.32} radius={0.066} />;
}

function RearSpring({ corner }: { corner: Corner }) {
  const { roughness } = useAssembly("chassis");
  const { bottom, top, travelShare } = rearSpring;
  const seat = ({ angle }: Moment): Vec3 => [
    corner.side * bottom[0],
    bottom[1] + wheelTravel(angle, corner, roughness) * travelShare,
    bottom[2],
  ];
  return (
    <Spring
      from={seat}
      to={bodyPoint(corner, top)}
      length={0.26}
      radius={0.054}
    />
  );
}

type SpringProps = {
  from: (moment: Moment) => Vec3;
  to: () => Vec3;
  length: number;
  radius: number;
};

function Spring({ from, to, length, radius }: SpringProps) {
  return (
    <>
      <MovingBetween from={from} to={to} restLength={length}>
        <Coil
          from={[0, 0.01, 0]}
          to={[0, length - 0.02, 0]}
          radius={radius}
          turns={6}
          wire={0.0075}
          tone="blue"
        />
      </MovingBetween>
      <MovingBetween from={from} to={to}>
        <Cylinder
          at={[0, 0, 0]}
          radius={radius + 0.014}
          length={0.006}
          tone="steel"
        />
      </MovingBetween>
      <Cylinder at={to()} radius={radius + 0.01} length={0.012} tone="rubber" />
    </>
  );
}
