import { useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { PartMaterial } from "../core/part-group";
import type { Vec3 } from "../core/primitives";
import { Box } from "../core/primitives";
import { useSceneState } from "../core/scene-context";
import { OnSkin } from "./on-skin";

const PIXELS_PER_METRE = 1600;

type Painter = (
  canvas: CanvasRenderingContext2D,
  width: number,
  height: number,
) => void;

function usePainting(width: number, height: number, paint: Painter) {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width * PIXELS_PER_METRE;
    canvas.height = height * PIXELS_PER_METRE;
    const context = canvas.getContext("2d");
    if (context) paint(context, canvas.width, canvas.height);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, [width, height, paint]);
}

type BadgeProps = {
  text: string;
  /** A point on the skin. */
  at: Vec3;
  /** Height of the letters in metres. */
  size: number;
};

/** Chrome letters without a background. */
export function Badge({ text, at, size }: BadgeProps) {
  const width = size * text.length * 0.95;
  const height = size * 1.4;
  const paint = useMemo<Painter>(
    () => (canvas, w, h) => {
      canvas.font = `700 ${h * 0.95}px Arial, sans-serif`;
      canvas.textAlign = "center";
      canvas.textBaseline = "middle";
      canvas.fillStyle = "#6f767d";
      canvas.fillText(text, w / 2, h / 2, w);
    },
    [text],
  );
  const map = usePainting(width, height, paint);
  return (
    <OnSkin at={at} lift={0.005}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <PartMaterial tone="plate" map={map} />
      </mesh>
    </OnSkin>
  );
}

/** Shown until the owner enters a number. */
const BLANK_PLATE = "C 180";
const PLATE = { width: 0.52, height: 0.112 };

/** A Turkish number plate with the car's own number. */
export function NumberPlate({ at, rotation }: { at: Vec3; rotation: Vec3 }) {
  const plate = useSceneState().plate || BLANK_PLATE;
  const paint = useMemo<Painter>(
    () => (canvas, w, h) => {
      const band = h * 0.42;
      canvas.fillStyle = "#f4f5f5";
      canvas.fillRect(0, 0, w, h);
      canvas.fillStyle = "#1b4fb0";
      canvas.fillRect(0, 0, band, h);
      canvas.fillStyle = "#ffffff";
      canvas.font = `700 ${h * 0.24}px Arial, sans-serif`;
      canvas.fillText("TR", h * 0.06, h * 0.9);
      canvas.fillStyle = "#0c0d0f";
      canvas.textAlign = "center";
      canvas.textBaseline = "middle";
      canvas.font = `700 ${h * 0.86}px "Arial Narrow", Arial, sans-serif`;
      canvas.fillText(plate, band + (w - band) / 2, h * 0.54, w - band * 1.4);
    },
    [plate],
  );
  const map = usePainting(PLATE.width, PLATE.height, paint);
  return (
    <group position={at} rotation={rotation}>
      <Box
        at={[0, 0, -0.006]}
        size={[PLATE.width + 0.012, PLATE.height + 0.012, 0.01]}
        radius={0.004}
        tone="plastic"
      />
      <mesh>
        <planeGeometry args={[PLATE.width, PLATE.height]} />
        <PartMaterial tone="plate" map={map} />
      </mesh>
    </group>
  );
}
