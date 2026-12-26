import { Box, Cylinder, Tube } from "../core/primitives";
import { cylinders } from "../engine/kinematics";
import { exhaustCollector, exhaustRunner } from "../engine/layout";
import { CatalyticConverter } from "../exhaust/catalyst";
import { ExhaustPipes, Muffler } from "../exhaust/pipes";
import { engineOrigin } from "./layout";
import type { SystemModel } from "./types";

export const exhaust: SystemModel<"exhaust"> = {
  parts: {
    "exhaust-manifold": () => (
      <group position={engineOrigin}>
        {cylinders.map(({ number, z }) => (
          <group key={number}>
            <Tube points={exhaustRunner(z)} radius={0.018} tone="iron" />
            <Box
              at={[-0.122, 0.285, z]}
              size={[0.01, 0.056, 0.066]}
              tone="iron"
            />
          </group>
        ))}
        <Cylinder
          at={exhaustCollector}
          radius={0.036}
          length={0.05}
          tone="iron"
        />
      </group>
    ),
    "catalytic-converter": CatalyticConverter,
    "exhaust-pipes": ExhaustPipes,
    muffler: Muffler,
  },
};
