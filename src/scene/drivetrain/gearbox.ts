/**
 * The five-speed 722.6 automatic: three planetary sets whose members are held
 * or joined by six clutches. All speeds are relative to the input shaft; 1 is
 * as fast as the engine and negative runs backwards.
 */
export const gears = ["R", "N", "1", "2", "3", "4", "5"] as const;
export type Gear = (typeof gears)[number];

/** K clutches join two members, B brakes hold one to the casing. */
export const clutchIds = ["B1", "K1", "K2", "B2", "B3", "K3"] as const;
export type ClutchId = (typeof clutchIds)[number];

export const engagedClutches: Record<Gear, readonly ClutchId[]> = {
  R: ["B1", "B3", "K3"],
  N: ["B1", "K3"],
  "1": ["B1", "B2", "K3"],
  "2": ["K1", "B2", "K3"],
  "3": ["K1", "K2", "B2"],
  "4": ["K1", "K2", "K3"],
  "5": ["B1", "K2", "K3"],
};

/** Teeth on the sun divided by teeth on the ring gear. */
export const sunToRing = { front: 0.6306, middle: 0.486, rear: 0.6306 };
export type GearSetId = keyof typeof sunToRing;

export type GearSetSpeeds = { sun: number; carrier: number; ring: number };

/**
 * Solves the gear train. The input drives the front ring, the front carrier
 * drives the rear ring, the rear carrier drives the middle ring and the middle
 * carrier drives the wheels.
 */
export function gearSetSpeeds(gear: Gear): Record<GearSetId, GearSetSpeeds> {
  const engaged = new Set(engagedClutches[gear]);
  const { front: f, middle: m, rear: r } = sunToRing;

  // K1 locks the front set; otherwise B1 holds its sun.
  const frontSun = engaged.has("K1") ? 1 : 0;
  const frontCarrier = (1 + f * frontSun) / (1 + f);

  // The rear carrier: joined to the input, held, or driven by the rear set.
  let rearCarrier = frontCarrier / (1 + r);
  if (engaged.has("K2")) rearCarrier = 1;
  if (engaged.has("B3")) rearCarrier = 0;
  if (gear === "N") rearCarrier = (m * frontCarrier) / (r + (1 + r) * m);

  const rearSun = ((1 + r) * rearCarrier - frontCarrier) / r;
  const middleSun = engaged.has("B2") ? 0 : rearSun;
  return {
    front: { sun: frontSun, carrier: frontCarrier, ring: 1 },
    middle: {
      sun: middleSun,
      carrier: (rearCarrier + m * middleSun) / (1 + m),
      ring: rearCarrier,
    },
    rear: { sun: rearSun, carrier: rearCarrier, ring: frontCarrier },
  };
}

export function outputSpeed(gear: Gear): number {
  return gearSetSpeeds(gear).middle.carrier;
}

/** Input turns per output turn, or null when nothing is driven. */
export function gearRatio(gear: Gear): number | null {
  return gear === "N" ? null : 1 / outputSpeed(gear);
}

/** How fast the plates of a clutch turn; a held brake stands still. */
export function clutchSpeed(id: ClutchId, gear: Gear): number {
  const { front, middle, rear } = gearSetSpeeds(gear);
  const speeds: Record<ClutchId, number> = {
    B1: front.sun,
    K1: front.sun,
    K2: rear.carrier,
    B2: middle.sun,
    B3: rear.carrier,
    K3: rear.sun,
  };
  return speeds[id];
}

/** Turns of the driveshaft per turn of the rear wheels, approximately. */
export const FINAL_DRIVE = 3.07;
/** How much slower the inner wheel and faster the outer wheel turn. */
const BEND_DIFFERENCE = 0.3;

/** Speeds of both rear wheels. A bend to the left slows the left one. */
export function wheelSpeeds(gear: Gear, isTurning: boolean) {
  const average = outputSpeed(gear) / FINAL_DRIVE;
  const difference = isTurning ? BEND_DIFFERENCE : 0;
  return {
    average,
    left: average * (1 - difference),
    right: average * (1 + difference),
  };
}

const lockedGears: readonly Gear[] = ["3", "4", "5"];

/** From third gear on, a clutch bypasses the oil in the torque converter. */
export function isConverterLocked(gear: Gear): boolean {
  return lockedGears.includes(gear);
}
