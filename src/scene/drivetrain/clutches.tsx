import { Spinning } from "../close-up/motion";
import { Extrusion } from "../core/extrusion";
import { gearOutline } from "../core/outlines";
import { Ring } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import { clutchIds, clutchSpeed, engagedClutches } from "./gearbox";
import { clutchZ, SHAFT_Y } from "./layout";

const plate = gearOutline(20, 0.104, 0.006);
const plates = [-1.5, -0.5, 0.5, 1.5];
/** Distance between plates: oil pressure presses them together. */
const RELEASED_GAP = 0.0085;
const ENGAGED_GAP = 0.0052;

/** Six packs of plates. The engaged ones are closed and yellow. */
export function TransmissionClutches() {
  const { gear } = useAssembly("drivetrain");
  return clutchIds.map((id) => {
    const isEngaged = engagedClutches[gear].includes(id);
    const gap = isEngaged ? ENGAGED_GAP : RELEASED_GAP;
    const tone = isEngaged ? "yellow" : "brass";
    return (
      <group key={id} position={[0, SHAFT_Y, clutchZ[id]]}>
        <Spinning ratio={clutchSpeed(id, gear)}>
          {plates.map((place) => (
            <Extrusion
              key={place}
              outline={plate}
              hole={0.084}
              at={[0, 0, place * gap]}
              depth={0.0032}
              tone={tone}
            />
          ))}
        </Spinning>
        <Ring
          at={[0, 0, -2.4 * gap]}
          radius={0.096}
          thickness={0.0035}
          tone="aluminium"
        />
      </group>
    );
  });
}
