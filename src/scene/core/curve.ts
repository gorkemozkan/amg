type Points = readonly (readonly [position: number, value: number])[];

const STEPS = 1024;

/**
 * A smooth curve through the points that holds its end values. It is read from
 * a table, because building the skin asks for millions of values.
 */
export function curve(points: Points): (position: number) => number {
  const start = points[0][0];
  const scale = STEPS / (points[points.length - 1][0] - start);
  const table = Float64Array.from({ length: STEPS + 1 }, (_, step) =>
    interpolate(points, start + step / scale),
  );
  return (position) => {
    const at = Math.min(Math.max((position - start) * scale, 0), STEPS);
    const step = Math.min(Math.floor(at), STEPS - 1);
    return table[step] + (table[step + 1] - table[step]) * (at - step);
  };
}

function interpolate(points: Points, position: number): number {
  const next = points.findIndex(([end]) => end > position);
  if (next === -1) return points[points.length - 1][1];
  const index = Math.max(next - 1, 0);
  const [from, start] = points[index];
  const [to, end] = points[index + 1];
  const span = to - from;
  const t = (position - from) / span;
  const startSlope = slopeAt(points, index) * span;
  const endSlope = slopeAt(points, index + 1) * span;
  return (
    start * (2 * t ** 3 - 3 * t ** 2 + 1) +
    startSlope * (t ** 3 - 2 * t ** 2 + t) +
    end * (3 * t ** 2 - 2 * t ** 3) +
    endSlope * (t ** 3 - t ** 2)
  );
}

/** Flat at peaks and dips, so the curve never swings past its points. */
function slopeAt(points: Points, index: number): number {
  if (index === 0 || index === points.length - 1) {
    const [a, b] = index === 0 ? [0, 1] : [index - 1, index];
    return (points[b][1] - points[a][1]) / (points[b][0] - points[a][0]);
  }
  const [before, here, after] = points.slice(index - 1, index + 2);
  const left = (here[1] - before[1]) / (here[0] - before[0]);
  const right = (after[1] - here[1]) / (after[0] - here[0]);
  return left * right <= 0 ? 0 : (2 * left * right) / (left + right);
}

export function mix(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

export function smoothstep(from: number, to: number, value: number): number {
  const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
}

/** Keeps the sign, so rounded shapes work on both sides of zero. */
export function signedPower(value: number, exponent: number): number {
  return Math.sign(value) * Math.abs(value) ** exponent;
}

/** The larger value, with the crossover rounded over `radius`. */
export function smoothMax(a: number, b: number, radius: number): number {
  const overlap = Math.max(radius - Math.abs(a - b), 0);
  return Math.max(a, b) + overlap ** 2 / (4 * radius);
}

export function smoothMin(a: number, b: number, radius: number): number {
  return -smoothMax(-a, -b, radius);
}
