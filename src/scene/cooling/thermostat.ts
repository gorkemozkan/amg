/** Approximate temperatures in °C; check them before relying on them. */
export const OPENS_AT = 87;
export const FULLY_OPEN_AT = 102;
export const FAN_STARTS_AT = 104;

/** 0 keeps the coolant in the engine, 1 sends it through the radiator. */
export function thermostatOpening(temperature: number): number {
  const opening = (temperature - OPENS_AT) / (FULLY_OPEN_AT - OPENS_AT);
  return Math.min(Math.max(opening, 0), 1);
}

/** 0 is cold and 1 is working temperature, for colouring the coolant. */
export function warmth(temperature: number): number {
  return Math.min(Math.max((temperature - 20) / (OPENS_AT - 20), 0), 1);
}
