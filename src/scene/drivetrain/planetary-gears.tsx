import { Spinning } from "../close-up/motion";
import { circlePoints } from "../core/along";
import { Extrusion } from "../core/extrusion";
import { gearOutline, polarOutline } from "../core/outlines";
import { Cylinder } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import {
  type GearSetId,
  type GearSetSpeeds,
  gearSetSpeeds,
  sunToRing,
} from "./gearbox";
import { GEARBOX_END_Z, gearSetZ, SHAFT_Y } from "./layout";

const RING_RADIUS = 0.082;
const TOOTH_HEIGHT = 0.0032;
/** Metres of circumference per tooth, the same for gears that mesh. */
const TOOTH_PITCH = 0.0075;
const GEAR_WIDTH = 0.026;
const PLANET_COUNT = 4;

function toothed(radius: number) {
  const teeth = Math.round((radius * Math.PI * 2) / TOOTH_PITCH);
  return gearOutline(teeth, radius, TOOTH_HEIGHT);
}

const ringOutside = polarOutline(() => 0.093);
const ringTeeth = toothed(RING_RADIUS);

function createGearSet(ratio: number) {
  const sunRadius = RING_RADIUS * ratio;
  const planetRadius = (RING_RADIUS - sunRadius) / 2;
  const orbit = sunRadius + planetRadius;
  return {
    sun: toothed(sunRadius),
    planet: toothed(planetRadius),
    planetRadius,
    planets: circlePoints(PLANET_COUNT, orbit),
    carrier: polarOutline(
      (angle) => orbit + 0.006 * Math.cos(angle * PLANET_COUNT),
    ),
  };
}

const gearSets = {
  front: createGearSet(sunToRing.front),
  middle: createGearSet(sunToRing.middle),
  rear: createGearSet(sunToRing.rear),
};
const setIds = Object.keys(gearSets) as GearSetId[];

export function PlanetaryGears() {
  const { gear } = useAssembly("drivetrain");
  const speeds = gearSetSpeeds(gear);
  return (
    <>
      {setIds.map((id) => (
        <group key={id} position={[0, SHAFT_Y, gearSetZ[id]]}>
          <GearSet id={id} speeds={speeds[id]} />
        </group>
      ))}
      <group position={[0, SHAFT_Y, 0]}>
        <Shaft from={0.86} to={0.64} ratio={1} />
        <Shaft
          from={gearSetZ.middle}
          to={GEARBOX_END_Z}
          ratio={speeds.middle.carrier}
        />
      </group>
    </>
  );
}

function GearSet({ id, speeds }: { id: GearSetId; speeds: GearSetSpeeds }) {
  const { sun, planet, planetRadius, planets, carrier } = gearSets[id];
  // Seen from the carrier, the planets roll along the inside of the ring.
  const planetSpin =
    ((speeds.ring - speeds.carrier) * RING_RADIUS) / planetRadius;
  return (
    <>
      <Spinning ratio={speeds.ring}>
        <Extrusion
          outline={ringOutside}
          hole={ringTeeth}
          depth={GEAR_WIDTH + 0.004}
          tone="steel"
        />
      </Spinning>
      <Spinning ratio={speeds.sun}>
        <Extrusion outline={sun} hole={0.018} depth={GEAR_WIDTH} tone="brass" />
      </Spinning>
      <Spinning ratio={speeds.carrier}>
        <Extrusion
          outline={carrier}
          hole={0.02}
          at={[0, 0, -0.017]}
          depth={0.005}
          tone="blue"
        />
        {planets.map(([x, y]) => (
          <group key={`${x}${y}`} position={[x, y, 0]}>
            <Spinning ratio={planetSpin}>
              <Extrusion
                outline={planet}
                hole={0.005}
                depth={GEAR_WIDTH}
                tone="chrome"
              />
            </Spinning>
            <Cylinder
              at={[0, 0, 0]}
              radius={0.005}
              length={0.038}
              axis="z"
              tone="iron"
            />
          </group>
        ))}
      </Spinning>
    </>
  );
}

type ShaftProps = { from: number; to: number; ratio: number };

const splines = gearOutline(20, 0.0135, 0.002);

function Shaft({ from, to, ratio }: ShaftProps) {
  return (
    <Spinning ratio={ratio}>
      <Extrusion
        outline={splines}
        at={[0, 0, (from + to) / 2]}
        depth={from - to}
        tone="chrome"
      />
    </Spinning>
  );
}
