export type Outline = readonly (readonly [x: number, y: number])[];

/** An outline around the origin whose radius depends on the angle. */
export function polarOutline(
  radiusAt: (angle: number) => number,
  steps = 96,
): Outline {
  return Array.from({ length: steps }, (_, index) => {
    const angle = (index / steps) * Math.PI * 2;
    const radius = radiusAt(angle);
    return [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;
  });
}

/** A sprocket or gear: `radius` runs halfway up the teeth. */
export function gearOutline(
  teeth: number,
  radius: number,
  toothHeight: number,
): Outline {
  // Each tooth is a trapezoid: root, root, tip, tip.
  const corners = [
    [0, -0.5],
    [0.3, -0.5],
    [0.45, 0.5],
    [0.85, 0.5],
  ];
  return Array.from({ length: teeth }).flatMap((_, tooth) =>
    corners.map(([share, height]) => {
      const angle = ((tooth + share) / teeth) * Math.PI * 2;
      const distance = radius + height * toothHeight;
      return [Math.cos(angle) * distance, Math.sin(angle) * distance] as const;
    }),
  );
}
