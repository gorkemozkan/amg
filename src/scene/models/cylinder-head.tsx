import { Box, Cylinder, Ring, Rod } from "../core/primitives";
import { cylinders } from "../engine/kinematics";
import { CAM_X, CAM_Y } from "../engine/layout";
import { Camshafts, Valves } from "../engine/valve-train";
import { engineOrigin } from "./layout";
import type { SystemModel } from "./types";

const capsZ = [0.19, 0.09, 0, -0.09, -0.19];
/** Top of the plastic cover, 45 cm above the crankshaft. */
const COVER_Y = 0.452;

export const cylinderHead: SystemModel<"cylinder-head"> = {
  origin: engineOrigin,
  parts: {
    "cylinder-head-housing": () => (
      <>
        <Box at={[0, 0.278, 0]} size={[0.23, 0.064, 0.43]} tone="housing" />
        <Box at={[0, 0.328, 0]} size={[0.24, 0.036, 0.43]} tone="housing" />
        {cylinders.map(({ number, z }) => (
          <group key={number}>
            <Rod
              from={[0.03, 0.256, z]}
              to={[0.118, 0.284, z]}
              radius={0.017}
              tone="housing"
            />
            <Rod
              from={[-0.03, 0.256, z]}
              to={[-0.118, 0.284, z]}
              radius={0.016}
              tone="housing"
            />
          </group>
        ))}
        {capsZ.flatMap((z) =>
          [CAM_X, -CAM_X].map((x) => (
            <Box
              key={`${x}${z}`}
              at={[x, CAM_Y + 0.017, z]}
              size={[0.046, 0.009, 0.014]}
              tone="aluminium"
            />
          )),
        )}
      </>
    ),
    camshafts: Camshafts,
    valves: Valves,
    "valve-cover": ValveCover,
  },
};

/** Star, oil cap and a separate front lid. */
function ValveCover() {
  return (
    <>
      <Box at={[0, 0.376, 0]} size={[0.25, 0.026, 0.43]} tone="aluminium" />
      <Box
        at={[0, COVER_Y - 0.02, -0.065]}
        size={[0.27, 0.05, 0.3]}
        tone="plastic"
      />
      <Box
        at={[0, COVER_Y - 0.03, 0.15]}
        size={[0.28, 0.05, 0.12]}
        radius={0.016}
        tone="plastic"
      />
      {[-0.034, -0.017, 0, 0.017, 0.034].map((x) => (
        <Box
          key={x}
          at={[x, COVER_Y + 0.006, -0.07]}
          size={[0.009, 0.007, 0.28]}
          radius={0.002}
          tone="plastic"
        />
      ))}
      <group position={[0, COVER_Y + 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <Star />
      </group>
      <Cylinder
        at={[0.065, COVER_Y + 0.012, 0.055]}
        radius={0.029}
        length={0.02}
        tone="rubber"
      />
      <Box
        at={[0.065, COVER_Y + 0.026, 0.055]}
        size={[0.016, 0.014, 0.05]}
        rotation={[0, 0.3, 0]}
        tone="rubber"
      />
    </>
  );
}

function Star() {
  return (
    <>
      <Cylinder
        at={[0, 0, -0.002]}
        radius={0.033}
        length={0.006}
        axis="z"
        tone="plastic"
      />
      <Ring at={[0, 0, 0]} radius={0.032} thickness={0.003} tone="chrome" />
      {[90, 210, 330].map((degrees) => {
        const angle = (degrees * Math.PI) / 180;
        return (
          <Rod
            key={degrees}
            from={[0, 0, 0.002]}
            to={[Math.cos(angle) * 0.031, Math.sin(angle) * 0.031, 0.002]}
            radius={0.003}
            tone="chrome"
          />
        );
      })}
    </>
  );
}
