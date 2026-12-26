import {
  createContext,
  type ReactNode,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { DoubleSide, type Group } from "three";
import type { PartId, SystemId } from "@/data/parts";
import { explodeOffset } from "../close-up/assemblies";
import { type BakedMesh, bakeMeshes, type Surfacing } from "./bake";
import { getPartMode, type PartMode } from "./part-mode";
import { useSceneState } from "./scene-context";
import { statusColors, tones } from "./tones";
import { Xray } from "./xray-material";

type Look = {
  mode: PartMode;
  isHovered: boolean;
  statusColor: string | null;
  /** How clearly the outline shows when the part is see-through. */
  outline: number;
  /** Housings are drawn closed instead of see-through. */
  isClosed: boolean;
};

const defaultLook: Look = {
  mode: "ghost",
  isHovered: false,
  statusColor: null,
  outline: 0.3,
  isClosed: false,
};

const LookContext = createContext(defaultLook);

type PartGroupProps = {
  partId: PartId;
  systemId: SystemId;
  children: ReactNode;
};

/** Gives the meshes of one part a shared look and makes them pickable. */
export function PartGroup({ partId, systemId, children }: PartGroupProps) {
  const scene = useSceneState();
  const mode = getPartMode({ id: partId, systemId }, scene.selection, scene);
  const status = scene.statuses?.[partId];

  if (mode === "hidden") return null;
  // Without a selection only the car's skin is see-through; keep its shape.
  const carOutline = scene.selection.systemId ? 0.14 : 0.6;
  const ghostOutline = scene.closeUp ? 0.25 : carOutline;
  return (
    <LookContext
      value={{
        mode,
        isHovered: scene.hoveredPartId === partId,
        statusColor: status ? statusColors[status] : null,
        outline: mode === "nearby" ? 0.9 : ghostOutline,
        isClosed: !scene.xray,
      }}
    >
      <group
        position={explodeOffset(partId, scene.closeUp)}
        userData={{ partId, mode }}
      >
        <Still key={scene.plate} isStill={!scene.closeUp}>
          {children}
        </Still>
      </group>
    </LookContext>
  );
}

/** A casing that is no part itself: a ghost in the car, solid close up. */
export function CasingGroup({ children }: { children: ReactNode }) {
  const { closeUp, xray, selection } = useSceneState();
  if (closeUp?.explode) return null;
  const isGhost = !closeUp || (xray && Boolean(selection.systemId));
  return (
    <LookContext
      value={{
        ...defaultLook,
        mode: isGhost ? "ghost" : "solid",
        isClosed: !xray,
      }}
    >
      <Still isStill={!closeUp}>{children}</Still>
    </LookContext>
  );
}

type StillProps = { isStill: boolean; children: ReactNode };

/**
 * Draws a part with as few meshes as possible while nothing on it moves. The
 * shapes are built once, joined, and dropped. Reload after editing a model.
 */
function Still({ isStill, children }: StillProps) {
  const group = useRef<Group>(null);
  const [baked, setBaked] = useState<BakedMesh[] | null>(null);

  useLayoutEffect(() => {
    const meshes = isStill && group.current ? bakeMeshes(group.current) : null;
    setBaked(meshes);
    return () => {
      for (const { geometry } of meshes ?? []) geometry.dispose();
    };
  }, [isStill]);

  if (!isStill || !baked) return <group ref={group}>{children}</group>;
  return baked.map(({ key, geometry, tone, map }) => (
    <mesh key={key} geometry={geometry}>
      <PartMaterial tone={tone} map={map} />
    </mesh>
  ));
}

/** `map` is painted on top; its clear areas stay clear. */
type PartMaterialProps = Surfacing;

export function PartMaterial({ tone, map }: PartMaterialProps) {
  const { mode, isHovered, statusColor, outline, isClosed } =
    useContext(LookContext);
  if (mode === "ghost" || mode === "nearby") {
    return (
      <Xray
        strength={isHovered ? 2 : outline}
        userData={{ tone, map } satisfies Surfacing}
      />
    );
  }

  const {
    color,
    opacity: toneOpacity,
    clearcoat,
    glow: toneGlow,
    ...surface
  } = {
    opacity: 1,
    clearcoat: 0,
    glow: 0,
    ...tones[tone],
  };
  const opacity = tone === "housing" && isClosed ? 1 : toneOpacity;
  const baseColor = statusColor ?? color;
  const glow = mode === "highlighted" ? 0.45 : isHovered ? 0.3 : toneGlow;
  return (
    <meshPhysicalMaterial
      {...surface}
      userData={{ tone, map } satisfies Surfacing}
      map={map}
      alphaTest={map ? 0.4 : 0}
      clearcoat={clearcoat}
      clearcoatRoughness={0.06}
      color={baseColor}
      emissive={mode === "highlighted" ? "#4ea3f5" : baseColor}
      emissiveMap={map}
      emissiveIntensity={glow}
      opacity={opacity}
      transparent={opacity < 1}
      depthWrite={opacity === 1}
      side={DoubleSide}
    />
  );
}
