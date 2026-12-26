import { FrontBumper, Grille, Headlights } from "../body/front";
import { Sunroof, Windows, Wipers } from "../body/glass";
import { Antenna, RearEnd, RearSpoiler } from "../body/rear";
import { Mirrors, PaintedMetal } from "../body/sides";
import { FenderLiners, Tires, WheelBolts, Wheels } from "../body/wheels";
import { BothSides, Tube, type Vec3 } from "../core/primitives";
import type { SystemModel } from "./types";

const frontDrain: Vec3[] = [
  [0.5, 1.3, 0.02],
  [0.6, 1.02, 0.5],
  [0.66, 0.84, 0.68],
  [0.7, 0.35, 0.8],
];
const rearDrain: Vec3[] = [
  [0.5, 1.3, -0.95],
  [0.56, 1.1, -1.32],
  [0.66, 0.85, -1.75],
  [0.7, 0.4, -1.95],
];

export const body: SystemModel<"body"> = {
  parts: {
    paint: () => (
      <>
        <PaintedMetal />
        <RearEnd />
        <Mirrors />
        <Antenna />
      </>
    ),
    headlights: Headlights,
    "front-bumper": FrontBumper,
    "front-grille": Grille,
    "fender-liners": FenderLiners,
    "rear-spoiler": RearSpoiler,
    windows: Windows,
    wipers: Wipers,
    sunroof: Sunroof,
    "sunroof-drains": () => (
      <BothSides>
        <Tube points={frontDrain} radius={0.007} tone="blue" />
        <Tube points={rearDrain} radius={0.007} tone="blue" />
      </BothSides>
    ),
    wheels: Wheels,
    "wheel-bolts": WheelBolts,
    tires: Tires,
  },
};
