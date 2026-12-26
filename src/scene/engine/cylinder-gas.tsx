import { useRef } from "react";
import type { Mesh, MeshBasicMaterial } from "three";
import { strokeColors } from "../close-up/flow-colors";
import { useMotionFrame } from "../close-up/motion";
import { cylinders, pistonHeight, type Stroke, strokeAt } from "./kinematics";
import { BORE_RADIUS, HEAD_FLOOR_Y } from "./layout";

const CROWN_ABOVE_PIN = 0.0355;
const SPARK_SHARE = 0.12;

/** The burning gas glows at first and fades as it pushes the piston down. */
const density: Record<Stroke, (progress: number) => number> = {
  intake: () => 0.28,
  compression: (progress) => 0.28 + progress * 0.35,
  power: (progress) => 0.85 - progress * 0.5,
  exhaust: (progress) => 0.35 - progress * 0.15,
};

/** What fills each cylinder above its piston, coloured by stroke. */
export function CylinderGas() {
  return cylinders.map(({ number, z, firesAt }) => (
    <Gas key={number} z={z} firesAt={firesAt} />
  ));
}

function Gas({ z, firesAt }: { z: number; firesAt: number }) {
  const volume = useRef<Mesh>(null);
  const material = useRef<MeshBasicMaterial>(null);
  const spark = useRef<Mesh>(null);

  useMotionFrame(({ angle: crankAngle }) => {
    if (!volume.current || !material.current || !spark.current) return;
    const { stroke, progress } = strokeAt(crankAngle, firesAt);
    const crown = pistonHeight(crankAngle, firesAt) + CROWN_ABOVE_PIN;
    volume.current.position.y = (crown + HEAD_FLOOR_Y) / 2;
    volume.current.scale.y = HEAD_FLOOR_Y - crown;
    material.current.color.set(strokeColors[stroke]);
    material.current.opacity = density[stroke](progress);
    spark.current.visible = stroke === "power" && progress < SPARK_SHARE;
  });

  return (
    <group position={[0, 0, z]}>
      <mesh ref={volume} raycast={() => null} renderOrder={5}>
        <cylinderGeometry
          args={[BORE_RADIUS - 0.001, BORE_RADIUS - 0.001, 1, 40]}
        />
        <meshBasicMaterial ref={material} transparent depthWrite={false} />
      </mesh>
      <mesh
        ref={spark}
        position={[0, HEAD_FLOOR_Y - 0.006, 0]}
        raycast={() => null}
        renderOrder={11}
      >
        <sphereGeometry args={[0.009, 16, 12]} />
        <meshBasicMaterial
          color="#fff3d0"
          transparent
          depthTest={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
