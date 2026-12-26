import { BothSides, Box, Cylinder, Rod, type Vec3 } from "../core/primitives";
import { Pad } from "./pad";

/** Middle of a front seat, measured from the middle of the car. */
export const SEAT_X = 0.37;
const RAIL = { x: 0.2, y: 0.256, z: -0.11, length: 0.56 };
/** Tilt of the backrests; negative leans back. */
const FRONT_RAKE = -0.3;
const REAR_RAKE = -0.4;

export function Seats() {
  return (
    <>
      <BothSides>
        <FrontSeat />
      </BothSides>
      <RearBench />
    </>
  );
}

export function SeatBolts() {
  return (
    <BothSides>
      {[-RAIL.x, RAIL.x].flatMap((x) =>
        [0.12, -0.34].map((z) => (
          <Cylinder
            key={`${x}${z}`}
            at={[SEAT_X + x, 0.272, z]}
            radius={0.013}
            length={0.03}
            tone="brass"
          />
        )),
      )}
    </BothSides>
  );
}

function FrontSeat() {
  return (
    <group position={[SEAT_X, 0, 0]}>
      <BothSides>
        <Box
          at={[RAIL.x, RAIL.y, RAIL.z]}
          size={[0.034, 0.018, RAIL.length]}
          tone="steel"
        />
        <Pad
          at={[0.216, 0.445, -0.1]}
          size={[0.115, 0.17, 0.5]}
          rotation={[-0.1, 0, -0.12]}
          tone="leather"
        />
      </BothSides>
      <Box
        at={[0, 0.33, -0.12]}
        size={[0.46, 0.12, 0.44]}
        radius={0.03}
        tone="plastic"
      />
      <Pad
        at={[0, 0.445, -0.08]}
        size={[0.36, 0.135, 0.52]}
        rotation={[-0.1, 0, 0]}
        tone="fabric"
      />
      <Pad
        at={[0, 0.462, 0.14]}
        size={[0.44, 0.12, 0.13]}
        rotation={[-0.1, 0, 0]}
        softness={0.55}
        tone="leather"
      />
      <group position={[0, 0.45, -0.31]} rotation={[FRONT_RAKE, 0, 0]}>
        <Pad at={[0, 0.28, 0]} size={[0.35, 0.6, 0.12]} tone="fabric" />
        <BothSides>
          <Pad
            at={[0.205, 0.26, 0.025]}
            size={[0.11, 0.54, 0.18]}
            rotation={[0, -0.2, 0.04]}
            tone="leather"
          />
        </BothSides>
        <Pad
          at={[0, 0.545, -0.005]}
          size={[0.45, 0.17, 0.125]}
          softness={0.55}
          taper={0.2}
          tone="leather"
        />
        <Pad
          at={[0, 0.29, -0.065]}
          size={[0.45, 0.62, 0.07]}
          softness={0.35}
          taper={0.15}
          tone="plastic"
        />
        <Headrest y={0.72} width={0.27} />
      </group>
    </group>
  );
}

function RearBench() {
  const places = [-0.41, 0.41];
  return (
    <>
      {places.map((x) => (
        <Pad
          key={x}
          at={[x, 0.43, -0.98]}
          size={[0.48, 0.17, 0.52]}
          rotation={[-0.08, 0, 0]}
          tone="leather"
        />
      ))}
      <Pad
        at={[0, 0.44, -0.98]}
        size={[0.36, 0.16, 0.5]}
        rotation={[-0.08, 0, 0]}
        tone="fabric"
      />
      <group position={[0, 0.46, -1.15]} rotation={[REAR_RAKE, 0, 0]}>
        {places.map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <Pad at={[0, 0.28, 0]} size={[0.48, 0.6, 0.15]} tone="leather" />
            <Pad
              at={[0, 0.27, 0.022]}
              size={[0.33, 0.48, 0.13]}
              tone="fabric"
            />
            <Headrest y={0.655} width={0.25} />
          </group>
        ))}
        <Pad at={[0, 0.27, 0]} size={[0.36, 0.57, 0.15]} tone="leather" />
        <Pad
          at={[0, 0.27, 0.035]}
          size={[0.2, 0.42, 0.13]}
          softness={0.3}
          tone="leather"
        />
        <Headrest y={0.625} width={0.21} />
      </group>
    </>
  );
}

/** Sits on two posts, in the frame of a backrest. */
function Headrest({ y, width }: { y: number; width: number }) {
  const foot = (x: number): Vec3 => [x, y - 0.17, 0];
  return (
    <>
      <Pad
        at={[0, y, 0.005]}
        size={[width, 0.17, 0.105]}
        softness={0.55}
        tone="leather"
      />
      {[-0.055, 0.055].map((x) => (
        <Rod
          key={x}
          from={foot(x)}
          to={[x, y, 0]}
          radius={0.006}
          tone="chrome"
        />
      ))}
    </>
  );
}
