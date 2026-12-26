import { useFrame, useThree } from "@react-three/fiber";
import {
  createContext,
  type ReactNode,
  type RefObject,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import type { Group } from "three";
import type { Axis } from "../core/primitives";
import { useSceneState } from "../core/scene-context";
import { shaftRpm } from "./close-up";

type Clock = {
  angle: number;
  /** Angle of the last cold start; -Infinity once oil is everywhere. */
  coldStartAngle: number;
};

const FULL_TURN = Math.PI * 2;
/** A long pause between frames must not make the parts jump. */
const MAX_FRAME_SECONDS = 0.1;

const ClockContext = createContext<RefObject<Clock> | null>(null);

/** Turns the driving shaft of a close-up. All movement is read from it. */
export function MotionClock({ children }: { children: ReactNode }) {
  const { closeUp } = useSceneState();
  const invalidate = useThree((state) => state.invalidate);
  const clock = useRef<Clock>({
    angle: 0.7,
    coldStartAngle: Number.NEGATIVE_INFINITY,
  });
  const rpm = shaftRpm(closeUp);
  const coldStarts = closeUp?.assembly === "engine" ? closeUp.coldStarts : 0;

  useEffect(() => {
    clock.current.coldStartAngle =
      coldStarts > 0 ? clock.current.angle : Number.NEGATIVE_INFINITY;
    invalidate();
  }, [coldStarts, invalidate]);

  // The scene only draws on request, so a running engine asks for each frame.
  useEffect(() => {
    if (rpm > 0) invalidate();
  }, [rpm, invalidate]);

  useFrame((_, delta) => {
    if (rpm === 0) return;
    const seconds = Math.min(delta, MAX_FRAME_SECONDS);
    clock.current.angle += (rpm / 60) * seconds * FULL_TURN;
    invalidate();
  });

  return <ClockContext value={clock}>{children}</ClockContext>;
}

export type Moment = {
  /** Radians turned by the crankshaft, or by the wheels of the chassis. */
  angle: number;
  turnsSinceColdStart: number;
};

/** Runs before the first draw and then on every drawn frame. */
export function useMotionFrame(update: (moment: Moment) => void) {
  const clock = useContext(ClockContext);
  if (!clock) throw new Error("useMotionFrame needs a MotionClock");

  const apply = () => {
    const { angle, coldStartAngle } = clock.current;
    update({
      angle,
      turnsSinceColdStart: (angle - coldStartAngle) / FULL_TURN,
    });
  };
  useLayoutEffect(apply);
  useFrame(apply);
}

type MovingProps = {
  pose: (group: Group, moment: Moment) => void;
  children: ReactNode;
};

/** A group that takes its position from the clock. */
export function Moving({ pose, children }: MovingProps) {
  const group = useRef<Group>(null);
  useMotionFrame((moment) => {
    if (group.current) pose(group.current, moment);
  });
  return <group ref={group}>{children}</group>;
}

type SpinningProps = {
  /** Turns per turn of the driving shaft; negative runs the other way. */
  ratio: number;
  axis?: Axis;
  children: ReactNode;
};

/** Around z: clockwise from the front like the crank; around x: rolls forward. */
export function Spinning({ ratio, axis = "z", children }: SpinningProps) {
  return (
    <Moving
      pose={(group, { angle }) => {
        group.rotation[axis] = angle * (axis === "z" ? -ratio : ratio);
      }}
    >
      {children}
    </Moving>
  );
}
