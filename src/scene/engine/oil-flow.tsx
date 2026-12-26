import { oilColors } from "../close-up/flow-colors";
import { FlowStream } from "../close-up/flow-stream";
import type { Vec3 } from "../core/primitives";
import { type oilArrival, oilPressure } from "./kinematics";
import { CAM_X, CAM_Y, CHAIN_Z } from "./layout";

type OilLine = {
  id: string;
  place: keyof typeof oilArrival;
  points: Vec3[];
  isReturning?: boolean;
};

const GALLERY_X = 0.09;
const bearingsZ = [0.18, 0.09, 0, -0.09, -0.18];

const oilLines: OilLine[] = [
  {
    id: "pump",
    place: "pump",
    points: [
      [0, -0.176, -0.03],
      [0, -0.12, 0.12],
      [0, -0.1, 0.18],
    ],
  },
  {
    id: "filter",
    place: "filter",
    points: [
      [0, -0.1, 0.18],
      [0.1, -0.06, 0.19],
      [0.155, 0.08, 0.17],
      [0.155, 0.23, 0.17],
    ],
  },
  {
    id: "gallery",
    place: "gallery",
    points: [
      [0.155, 0.13, 0.17],
      [GALLERY_X, 0.04, 0.19],
      [GALLERY_X, 0.03, 0],
      [GALLERY_X, 0.03, -0.19],
    ],
  },
  ...bearingsZ.map(
    (z): OilLine => ({
      id: `bearing${z}`,
      place: "bearings",
      points: [
        [GALLERY_X, 0.03, z],
        [0.045, 0.012, z],
        [0, 0, z],
      ],
    }),
  ),
  {
    id: "tensioner",
    place: "tensioner",
    points: [
      [GALLERY_X, 0.04, 0.19],
      [0, 0.09, 0.2],
      [-0.1, 0.16, 0.2],
      [-0.14, 0.17, CHAIN_Z],
    ],
  },
  {
    id: "head",
    place: "head",
    points: [
      [0.155, 0.2, 0.17],
      [0.12, 0.26, 0.2],
      [0, 0.3, 0.2],
    ],
  },
  ...[1, -1].flatMap((side): OilLine[] => [
    {
      id: `adjuster${side}`,
      place: "adjusters",
      points: [
        [0, 0.3, 0.2],
        [side * 0.03, 0.32, 0.215],
        [side * CAM_X, CAM_Y, CHAIN_Z + 0.01],
      ],
    },
    {
      id: `camshaft${side}`,
      place: "camshafts",
      points: [
        [side * CAM_X, CAM_Y, 0.2],
        [side * CAM_X, CAM_Y, 0],
        [side * CAM_X, CAM_Y, -0.2],
      ],
    },
    {
      id: `drain${side}`,
      place: "drain",
      isReturning: true,
      points: [
        [side * 0.095, 0.3, -0.17],
        [side * 0.095, 0.12, -0.17],
        [side * 0.09, -0.06, -0.15],
        [side * 0.05, -0.16, -0.1],
      ],
    },
  ]),
];

/** Fills up line by line after a cold start. */
export function OilFlow() {
  return oilLines.map(({ id, place, points, isReturning }) => (
    <FlowStream
      key={id}
      points={points}
      color={isReturning ? oilColors.returning : oilColors.pressure}
      size={0.0045}
      spacing={0.017}
      reach={({ turnsSinceColdStart }) =>
        oilPressure(turnsSinceColdStart, place)
      }
    />
  ));
}
