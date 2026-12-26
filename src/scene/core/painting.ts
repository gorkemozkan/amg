import { useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

const PIXELS_PER_METRE = 1600;

export type Painter = (
  canvas: CanvasRenderingContext2D,
  width: number,
  height: number,
) => void;

/** A texture drawn in code. Sizes are in metres; keep `paint` stable. */
export function usePainting(
  width: number,
  height: number,
  paint: Painter,
  pixelsPerMetre = PIXELS_PER_METRE,
) {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width * pixelsPerMetre;
    canvas.height = height * pixelsPerMetre;
    const context = canvas.getContext("2d");
    if (context) paint(context, canvas.width, canvas.height);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, [width, height, paint, pixelsPerMetre]);
}
