import { useRef } from "react";
import { type InstancedMesh, Object3D } from "three";
import { Moving, Spinning, useMotionFrame } from "../close-up/motion";
import { Extrusion } from "../core/extrusion";
import { gearOutline, type Outline } from "../core/outlines";
import { PartMaterial } from "../core/part-group";
import { Box, Cylinder, Ring, Rod } from "../core/primitives";
import { oilPressure } from "./kinematics";
import {
  CAM_SPROCKET_RADIUS,
  CAM_X,
  CAM_Y,
  CHAIN_Z,
  CRANK_SPROCKET_RADIUS,
  chainLoop,
  linkCount,
  slackSpan,
  tightSpan,
} from "./layout";

const LINK_LENGTH = chainLoop.length / linkCount;
/** How far the chain swings while the tensioner has no oil pressure. */
const SLACK_SWING = 0.006;
const GUIDE_GAP = 0.0095;

const link = new Object3D();

export function TimingChain() {
  const mesh = useRef<InstancedMesh>(null);

  useMotionFrame(({ angle: crankAngle, turnsSinceColdStart }) => {
    if (!mesh.current) return;
    const slack = 1 - oilPressure(turnsSinceColdStart, "tensioner");
    const travel = crankAngle * CRANK_SPROCKET_RADIUS;
    for (let index = 0; index < linkCount; index++) {
      const distance = (index * LINK_LENGTH + travel) % chainLoop.length;
      const { x, y, heading } = chainLoop.at(distance);
      const along =
        (distance - slackSpan.start) / (slackSpan.end - slackSpan.start);
      const swing =
        along < 1
          ? slack *
            SLACK_SWING *
            Math.sin(along * Math.PI) *
            Math.sin(crankAngle * 3 + along * 5)
          : 0;
      link.position.set(x + swing, y, CHAIN_Z);
      link.rotation.z = heading;
      // Links alternate between wide outer and narrow inner plates.
      link.scale.z = index % 2 === 0 ? 1 : 0.6;
      link.updateMatrix();
      mesh.current.setMatrixAt(index, link.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, linkCount]}
      frustumCulled={false}
    >
      <boxGeometry args={[LINK_LENGTH * 1.12, 0.0062, 0.013]} />
      <PartMaterial tone="brass" />
    </instancedMesh>
  );
}

type Span = typeof slackSpan;

/** A slightly bowed rail along the outside of a straight stretch of chain. */
function railOutline(span: Span, from: number, to: number): Outline {
  const steps = 14;
  const edge = (gap: number) =>
    Array.from({ length: steps + 1 }, (_, index) => {
      const share = index / steps;
      const { x, y, heading } = chainLoop.at(
        span.start + (span.end - span.start) * (from + (to - from) * share),
      );
      const bow = gap + 0.004 * (2 * share - 1) ** 2;
      const outward = heading + Math.PI / 2;
      return [
        x + Math.cos(outward) * bow,
        y + Math.sin(outward) * bow,
      ] as const;
    });
  return [...edge(GUIDE_GAP - 0.005), ...edge(GUIDE_GAP + 0.004).reverse()];
}

const slackRail = railOutline(slackSpan, 0.14, 0.86);
const tightRail = railOutline(tightSpan, 0.14, 0.86);

export function ChainGuides() {
  return (
    <>
      <Extrusion
        outline={slackRail}
        at={[0, 0, CHAIN_Z]}
        depth={0.016}
        tone="yellow"
      />
      <Extrusion
        outline={tightRail}
        at={[0, 0, CHAIN_Z]}
        depth={0.016}
        tone="yellow"
      />
      <Box
        at={[0, CAM_Y + CAM_SPROCKET_RADIUS + 0.009, CHAIN_Z]}
        size={[0.08, 0.008, 0.016]}
        tone="yellow"
      />
    </>
  );
}

const tensionerY = 0.17;
const slackMiddle = chainLoop.at((slackSpan.start + slackSpan.end) / 2);
const plungerTip = slackMiddle.x - GUIDE_GAP - 0.005;

/** The plunger only presses on the guide once oil pressure has arrived. */
export function ChainTensioner() {
  return (
    <>
      <Cylinder
        at={[plungerTip - 0.056, tensionerY, CHAIN_Z]}
        radius={0.016}
        length={0.056}
        axis="x"
        tone="aluminium"
      />
      <mesh
        position={[plungerTip - 0.09, tensionerY, CHAIN_Z]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.018, 0.018, 0.014, 6]} />
        <PartMaterial tone="steel" />
      </mesh>
      <Ring
        at={[plungerTip - 0.03, tensionerY, CHAIN_Z]}
        radius={0.016}
        thickness={0.0025}
        axis="x"
        tone="brass"
      />
      <Moving
        pose={(group, { turnsSinceColdStart }) => {
          const pressure = oilPressure(turnsSinceColdStart, "tensioner");
          group.position.x = (pressure - 1) * 0.01;
        }}
      >
        <Rod
          from={[plungerTip - 0.05, tensionerY, CHAIN_Z]}
          to={[plungerTip, tensionerY, CHAIN_Z]}
          radius={0.0085}
          tone="chrome"
        />
      </Moving>
    </>
  );
}

const camSprocket = gearOutline(36, CAM_SPROCKET_RADIUS - 0.0015, 0.004);
const crankSprocket = gearOutline(18, CRANK_SPROCKET_RADIUS - 0.0015, 0.004);

/** Four vanes that oil pushes to either side inside the adjuster. */
const vanes: Outline = Array.from({ length: 4 }).flatMap((_, index) => {
  const middle = (index * Math.PI) / 2;
  return [
    [middle - 0.55, 0.021],
    [middle - 0.16, 0.021],
    [middle - 0.12, 0.04],
    [middle + 0.12, 0.04],
    [middle + 0.16, 0.021],
    [middle + 0.55, 0.021],
  ].map(
    ([angle, radius]) =>
      [Math.cos(angle) * radius, Math.sin(angle) * radius] as const,
  );
});

export function CamshaftAdjusters() {
  return [CAM_X, -CAM_X].map((x) => (
    <group key={x} position={[x, CAM_Y, 0]}>
      <Spinning ratio={0.5}>
        <Extrusion
          outline={camSprocket}
          at={[0, 0, CHAIN_Z]}
          depth={0.007}
          hole={0.012}
          tone="steel"
        />
        <Ring
          at={[0, 0, CHAIN_Z + 0.012]}
          radius={0.044}
          thickness={0.0035}
          tone="iron"
        />
        <Moving
          pose={(group, { angle: crankAngle, turnsSinceColdStart }) => {
            // An empty adjuster lets the camshaft rattle back and forth.
            const play = 1 - oilPressure(turnsSinceColdStart, "adjusters");
            group.rotation.z = play * 0.2 * Math.sin(crankAngle * 2.5);
          }}
        >
          <Extrusion
            outline={vanes}
            at={[0, 0, CHAIN_Z + 0.01]}
            depth={0.012}
            hole={0.008}
            tone="brass"
          />
        </Moving>
      </Spinning>
      {/* The solenoid covers are bolted to the front and do not turn. */}
      <Cylinder
        at={[0, 0, CHAIN_Z + 0.044]}
        radius={0.027}
        length={0.026}
        axis="z"
        tone="aluminium"
      />
      <Cylinder
        at={[0, 0, CHAIN_Z + 0.06]}
        radius={0.008}
        length={0.008}
        axis="z"
        tone="steel"
      />
    </group>
  ));
}

export function CrankSprocket() {
  return (
    <Spinning ratio={1}>
      <Extrusion
        outline={crankSprocket}
        at={[0, 0, CHAIN_Z]}
        depth={0.007}
        hole={0.018}
        tone="steel"
      />
      <Cylinder
        at={[0, 0, CHAIN_Z - 0.01]}
        radius={0.021}
        length={0.014}
        axis="z"
        tone="iron"
      />
    </Spinning>
  );
}
