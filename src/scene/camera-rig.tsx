import { CameraControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Box3, type Object3D, PerspectiveCamera, Sphere, Vector3 } from "three";
import type { PartId } from "@/data/parts";
import { type AssemblyId, framedParts } from "./close-up/assemblies";
import type { CloseUp } from "./close-up/close-up";
import type { Selection } from "./core/part-mode";

/** Keeps some surroundings in view when a small part is selected. */
const MIN_RADIUS = 0.22;
const OVERVIEW_DIRECTION = new Vector3(0.95, 0.42, 1.15).normalize();
/** Assemblies that hide their most telling side from the usual view. */
const directions: Partial<Record<AssemblyId, Vector3>> = {
  // From behind the radiator, where the fan and the thermostat are.
  cooling: new Vector3(0.95, 0.75, -0.6).normalize(),
  // It runs along the right side of the car.
  exhaust: new Vector3(-1, 0.5, 0.12).normalize(),
};
/** Long shapes leave much of their bounding sphere empty, so go closer. */
const tightness: Partial<Record<AssemblyId, number>> = {
  drivetrain: 0.88,
  cooling: 0.86,
  exhaust: 0.94,
};
const OVERVIEW = new Sphere(new Vector3(0, 0.62, -0.1), 1.95);

type CameraRigProps = {
  selection: Selection;
  /** Null while the whole car is shown. */
  closeUp: CloseUp | null;
  resetCount: number;
};

/** Flies to the selected part or system and handles orbiting. */
export function CameraRig({ selection, closeUp, resetCount }: CameraRigProps) {
  const controls = useRef<CameraControls>(null);
  const isFirstView = useRef(true);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const { width, height } = useThree((state) => state.size);
  const { systemId, partId } = selection;
  const assembly = closeUp?.assembly;
  const framedAssembly = useRef(assembly);
  const explode = closeUp?.explode ?? 0;
  const framing = closeUp ? framedParts(closeUp).join() : "";

  // biome-ignore lint/correctness/useExhaustiveDependencies: resetCount asks for the same view again, and the effect below follows the framing.
  useEffect(() => {
    if (!controls.current || !(camera instanceof PerspectiveCamera)) return;

    const bounds = boundsOf(scene, { systemId, partId }, framing);
    const target = bounds ? fitted(bounds, assembly, explode) : OVERVIEW;
    const direction =
      bounds && systemId
        ? viewDirection(target.center, partId)
        : startDirection(assembly);

    const radius = Math.max(target.radius, MIN_RADIUS);
    const halfFov = (camera.fov * Math.PI) / 360;
    const narrowSide = Math.min(1, width / height);
    const distance = (radius * 1.08) / (Math.sin(halfFov) * narrowSide);
    const position = target.center.clone().addScaledVector(direction, distance);

    const prefersStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    controls.current.setLookAt(
      ...position.toArray(),
      ...target.center.toArray(),
      !isFirstView.current && !prefersStill,
    );
    isFirstView.current = false;
  }, [scene, camera, width, height, systemId, partId, assembly, resetCount]);

  // Loose parts and long hoses need more room, seen from the same side.
  useEffect(() => {
    // The effect above has already moved to a newly opened assembly.
    const isNew = framedAssembly.current !== assembly;
    framedAssembly.current = assembly;
    const bounds = isNew ? null : boundsOf(scene, {}, framing);
    if (bounds) {
      controls.current?.fitToSphere(fitted(bounds, assembly, explode), true);
    }
  }, [scene, assembly, explode, framing]);

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={0.35}
      maxDistance={12}
      maxPolarAngle={Math.PI * 0.62}
      smoothTime={0.35}
    />
  );
}

/** The box around the selection, or around the framed parts of a close-up. */
function boundsOf(
  scene: Object3D,
  { systemId, partId }: Selection,
  framing: string,
): Box3 | null {
  const framed = framing.split(",");
  const isTarget = ({ userData }: Object3D) => {
    if (partId) return userData.partId === partId;
    if (systemId) return userData.systemId === systemId;
    return framed.includes(userData.partId);
  };
  const bounds = new Box3();
  // Nothing has been drawn yet when a link opens a part directly.
  scene.updateMatrixWorld(true);
  scene.traverse((object) => {
    if (isTarget(object)) bounds.expandByObject(object);
  });
  return bounds.isEmpty() ? null : bounds;
}

/** The front left wheel stands for all four, or they would be tiny. */
const FRONT_LEFT = new Sphere(new Vector3(0.62, 0.45, 1.4), 0.44);

function fitted(
  bounds: Box3,
  assembly: AssemblyId | undefined,
  explode: number,
): Sphere {
  if (assembly === "chassis" && bounds.intersectsSphere(FRONT_LEFT)) {
    const { center, radius } = FRONT_LEFT;
    return new Sphere(center, radius + explode * 0.65);
  }
  const sphere = bounds.getBoundingSphere(new Sphere());
  sphere.radius *= (assembly && tightness[assembly]) ?? 1;
  return sphere;
}

function startDirection(assembly: AssemblyId | undefined): Vector3 {
  return (assembly && directions[assembly]) ?? OVERVIEW_DIRECTION;
}

/** Controls that only show their face from the driver's side. */
const facingDriver: readonly PartId[] = [
  "dashboard",
  "air-vents",
  "steering-wheel",
  "cruise-control",
  "center-console",
  "gear-selector",
];
const FROM_DRIVER = new Vector3(0.12, 0.55, -1).normalize();

/** Looks from the side and end of the car the part is closest to. */
function viewDirection(center: Vector3, partId?: PartId): Vector3 {
  if (partId && facingDriver.includes(partId)) return FROM_DRIVER;
  const side = center.x < -0.05 ? -1 : 1;
  const end = center.z < -0.2 ? -1 : 1;
  return new Vector3(side, 0.55, end * 0.85).normalize();
}
