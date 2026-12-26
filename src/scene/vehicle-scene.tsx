"use client";

import {
  ContactShadows,
  Environment,
  Grid,
  Lightformer,
} from "@react-three/drei";
import { Canvas, type ThreeEvent } from "@react-three/fiber";
import type { PartId } from "@/data/parts";
import { CameraRig } from "./camera-rig";
import { MotionClock } from "./close-up/motion";
import { CloseUpOverlay } from "./close-up/overlay";
import { pickPart } from "./core/find-part";
import { SceneContext, type SceneState } from "./core/scene-context";
import { VehicleParts } from "./vehicle-parts";

/** A pointer that moved further than this was turning the car, not clicking. */
const CLICK_TOLERANCE = 4;

type VehicleSceneProps = {
  state: SceneState;
  /** Increase to fly back to the current selection. */
  resetCount: number;
  onSelect: (partId: PartId) => void;
  onHover: (partId: PartId | null) => void;
};

export default function VehicleScene({
  state,
  resetCount,
  onSelect,
  onHover,
}: VehicleSceneProps) {
  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    const partId = pickPart(event.intersections);
    if (partId && event.delta <= CLICK_TOLERANCE) onSelect(partId);
  }

  function handlePointerMove(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    // Skips touch, and dragging with a mouse button held down.
    if (event.pointerType !== "mouse" || event.buttons > 0) return;
    onHover(pickPart(event.intersections));
  }

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: 32, near: 0.05, far: 60 }}
      className={state.hoveredPartId ? "cursor-pointer" : undefined}
      aria-hidden
    >
      <SceneContext value={state}>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: a scene group, not a DOM element; the panel lists the same parts as links. */}
        <group
          onClick={handleClick}
          onPointerMove={handlePointerMove}
          onPointerOut={() => onHover(null)}
        >
          <MotionClock>
            <VehicleParts />
            <CloseUpOverlay />
          </MotionClock>
        </group>
      </SceneContext>
      <CameraRig
        selection={state.selection}
        closeUp={state.closeUp}
        resetCount={resetCount}
      />
      <StudioLight />
      {!state.closeUp && <Ground hasShadow={!state.isolate} />}
    </Canvas>
  );
}

function Ground({ hasShadow }: { hasShadow: boolean }) {
  return (
    <>
      <Grid
        infiniteGrid
        cellSize={0.25}
        sectionSize={1}
        cellColor="#26282c"
        sectionColor="#3a3d44"
        cellThickness={0.6}
        sectionThickness={0.8}
        fadeDistance={24}
        fadeStrength={1.6}
      />
      {hasShadow && (
        <ContactShadows
          position={[0, 0.001, 0]}
          scale={9}
          resolution={512}
          blur={2.4}
          opacity={0.7}
          far={1.2}
          frames={1}
        />
      )}
    </>
  );
}

/** Soft boxes built in the scene, so no lighting image is downloaded. */
function StudioLight() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[4, 7, 5]} intensity={1.5} />
      <directionalLight position={[-5, 4, -6]} intensity={0.6} />
      <Environment resolution={256} frames={1}>
        <Lightformer
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 9, 1]}
          intensity={2.2}
        />
        {[-1, 1].map((side) => (
          <Lightformer
            key={side}
            position={[side * 7, 2, 0]}
            rotation={[0, -side * (Math.PI / 2), 0]}
            scale={[10, 1.4, 1]}
            intensity={1.6}
          />
        ))}
        <Lightformer position={[0, 2, 8]} scale={[8, 1.5, 1]} intensity={1.2} />
      </Environment>
    </>
  );
}
