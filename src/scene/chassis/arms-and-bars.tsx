import { Vector3 } from "three";
import type { Moment } from "../close-up/motion";
import { Box, Cylinder, Ring, Rod, Tube, type Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { cornerKey, eachCorner } from "./each-corner";
import { linkages } from "./linkage";
import { MovingBetween } from "./moving-between";
import { type Corner, corners, wheelTravel } from "./road";
import { bodyPoint, useCarrierPoint, WheelCorner } from "./wheel-corner";

export const ControlArms = eachCorner(({ corner }) => {
  const carrierPoint = useCarrierPoint(corner);
  return (
    <>
      {linkages[corner.axle].arms.map(({ from, to }) => (
        <MovingBetween
          key={from.join()}
          from={bodyPoint(corner, from)}
          to={carrierPoint(to)}
        >
          <Arm length={new Vector3(...from).distanceTo(new Vector3(...to))} />
        </MovingBetween>
      ))}
      <WheelCorner corner={corner}>
        <WheelCarrier isFront={corner.axle === "front"} />
      </WheelCorner>
    </>
  );
});

/** A rubber bush at the body, a ball joint at the wheel. */
function Arm({ length }: { length: number }) {
  return (
    <>
      <Cylinder
        at={[0, length / 2, 0]}
        radius={[0.011, 0.016]}
        length={length - 0.03}
        tone="aluminium"
      />
      <Ring at={[0, 0, 0]} radius={0.02} thickness={0.007} tone="aluminium" />
      <Cylinder
        at={[0, 0, 0]}
        radius={0.018}
        length={0.044}
        axis="z"
        tone="rubber"
      />
      <Cylinder
        at={[0, 0, 0]}
        radius={0.007}
        length={0.054}
        axis="z"
        tone="chrome"
      />
      <Cylinder
        at={[0, length, 0]}
        radius={0.02}
        length={0.022}
        tone="aluminium"
      />
      <Cylinder
        at={[0, length, 0]}
        radius={0.013}
        length={0.034}
        axis="z"
        tone="rubber"
      />
    </>
  );
}

/** Holds the wheel bearing; every arm ends here. */
function WheelCarrier({ isFront }: { isFront: boolean }) {
  return (
    <>
      <Cylinder
        at={[-0.105, 0, 0]}
        radius={0.045}
        length={0.05}
        axis="x"
        tone="iron"
      />
      <Rod
        from={[-0.11, -0.1, 0]}
        to={[isFront ? -0.14 : -0.11, 0.11, 0.01]}
        radius={0.017}
        tone="iron"
      />
      {isFront && (
        <Rod
          from={[-0.105, -0.03, 0.02]}
          to={[-0.11, -0.067, 0.11]}
          radius={0.012}
          tone="iron"
        />
      )}
    </>
  );
}

export function AntiRollBars() {
  return (
    <>
      {Object.values(linkages).map(({ antiRollBar: { middle, radius } }) => (
        <group key={radius}>
          <Tube points={middle} radius={radius} tone="steel" />
          {[-0.3, 0.3].map((x) => (
            <Box
              key={x}
              at={[x, middle[2][1], middle[2][2]]}
              size={[0.034, 0.042, 0.042]}
              tone="rubber"
            />
          ))}
        </group>
      ))}
      {corners.map((corner) => (
        <BarEnd key={cornerKey(corner)} corner={corner} />
      ))}
    </>
  );
}

/** The bent end of the bar, lifted by its wheel. */
function BarEnd({ corner }: { corner: Corner }) {
  const { pivot, end, radius } = linkages[corner.axle].antiRollBar;
  const length = new Vector3(...pivot).distanceTo(new Vector3(...end));
  return (
    <MovingBetween from={bodyPoint(corner, pivot)} to={useBarEnd(corner)}>
      <Cylinder
        at={[0, length / 2, 0]}
        radius={radius}
        length={length + radius}
        tone="steel"
      />
      <Cylinder
        at={[0, length, 0]}
        radius={radius * 1.5}
        length={0.012}
        axis="x"
        tone="steel"
      />
    </MovingBetween>
  );
}

function useBarEnd(corner: Corner) {
  const { roughness } = useAssembly("chassis");
  const [x, y, z] = linkages[corner.axle].antiRollBar.end;
  return ({ angle }: Moment): Vec3 => [
    corner.side * x,
    y + wheelTravel(angle, corner, roughness),
    z,
  ];
}

export const StabilizerLinks = eachCorner(({ corner }) => {
  const { antiRollBar, linkTo } = linkages[corner.axle];
  const length = new Vector3(...antiRollBar.end).distanceTo(
    new Vector3(...linkTo),
  );
  return (
    <MovingBetween
      from={useBarEnd(corner)}
      to={useCarrierPoint(corner)(linkTo)}
    >
      <Cylinder
        at={[0, length / 2, 0]}
        radius={0.0065}
        length={length}
        tone="steel"
      />
      {[0, length].map((y) => (
        <group key={y}>
          <Cylinder
            at={[0, y, 0]}
            radius={0.015}
            length={0.022}
            axis="x"
            tone="rubber"
          />
          <Cylinder
            at={[0, y, 0]}
            radius={0.006}
            length={0.042}
            axis="x"
            tone="chrome"
          />
        </group>
      ))}
    </MovingBetween>
  );
});
