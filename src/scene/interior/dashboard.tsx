import { curve, mix } from "../core/curve";
import { type Painter, usePainting } from "../core/painting";
import { PartMaterial } from "../core/part-group";
import {
  BothSides,
  Box,
  Cylinder,
  Ring,
  Surface,
  type Vec3,
} from "../core/primitives";
import { Pad } from "./pad";
import { SEAT_X } from "./seats";

/** Faces the driver: the car's back, tilted up a little. */
const facingDriver = (tilt: number): Vec3 => [tilt, Math.PI, 0];

const HALF_WIDTH = 0.73;
const SEGMENTS = 64;
/** The closed cross-section, from the windscreen over the top and back below. */
const profileZ = curve([
  [0, 0.86],
  [0.15, 0.72],
  [0.3, 0.54],
  [0.38, 0.45],
  [0.44, 0.428],
  [0.52, 0.44],
  [0.6, 0.47],
  [0.7, 0.52],
  [0.8, 0.66],
  [0.9, 0.84],
  [1, 0.86],
]);
const profileY = curve([
  [0, 0.895],
  [0.15, 0.915],
  [0.3, 0.912],
  [0.38, 0.895],
  [0.44, 0.855],
  [0.52, 0.79],
  [0.6, 0.72],
  [0.7, 0.62],
  [0.8, 0.6],
  [0.9, 0.7],
  [1, 0.895],
]);
const MIDDLE = { y: 0.78, z: 0.64 };

/** The moulded body. Its first and last ring shrink to a point as end caps. */
export const dashboardShape = (u: number, v: number): Vec3 => {
  const ring = Math.round(u * SEGMENTS);
  const share = Math.min(Math.max((ring - 1) / (SEGMENTS - 2), 0), 1);
  const across = mix(-1, 1, share);
  const isCap = ring === 0 || ring === SEGMENTS;
  const y = profileY(v) - 0.03 * Math.abs(across) ** 3;
  return [
    across * HALF_WIDTH,
    isCap ? MIDDLE.y : y,
    isCap ? MIDDLE.z : profileZ(v),
  ];
};

/** The centre stack; everything on it is placed in its own frame. */
export const STACK = {
  position: [0, 0.755, 0.4] as Vec3,
  rotation: facingDriver(-0.2),
};

export function Dashboard() {
  return (
    <>
      <Surface
        shape={dashboardShape}
        segments={[SEGMENTS, 48]}
        tone="leather"
      />
      <Pad
        at={[0, 0.918, 0.56]}
        size={[0.31, 0.022, 0.2]}
        softness={0.25}
        tone="plastic"
      />
      <Box
        at={[-0.44, 0.795, 0.432]}
        size={[0.52, 0.02, 0.016]}
        tone="silver"
      />
      <Box at={[0.65, 0.775, 0.436]} size={[0.1, 0.018, 0.016]} tone="silver" />
      {/* Glove box lid. */}
      <Pad
        at={[-0.44, 0.685, 0.478]}
        size={[0.44, 0.14, 0.03]}
        rotation={[-0.38, 0, 0]}
        softness={0.2}
        tone="plastic"
      />
      <Instruments />
      <Stack />
    </>
  );
}

const dials = [
  { x: -0.112, radius: 0.044, needle: 2.4, isBig: false },
  { x: 0, radius: 0.058, needle: -2.1, isBig: true },
  { x: 0.112, radius: 0.044, needle: -2.3, isBig: false },
];

function Instruments() {
  return (
    <group position={[SEAT_X, 0.878, 0.42]} rotation={facingDriver(-0.24)}>
      <Pad
        at={[0, 0, -0.06]}
        size={[0.41, 0.17, 0.17]}
        softness={0.35}
        taper={0.12}
        tone="plastic"
      />
      <Pad
        at={[0, 0.082, -0.02]}
        size={[0.42, 0.026, 0.18]}
        softness={0.5}
        tone="leather"
      />
      {dials.map(({ x, radius, needle, isBig }) => (
        <group key={x} position={[x, -0.004, 0.027]}>
          <Dial radius={radius} hasScreen={isBig} />
          <Ring
            at={[0, 0, 0.001]}
            radius={radius}
            thickness={0.0035}
            tone="chrome"
          />
          <group rotation={[0, 0, needle]}>
            <Box
              at={[0, radius * 0.6, 0.004]}
              size={[0.003, radius * 0.55, 0.002]}
              tone="needle"
            />
          </group>
        </group>
      ))}
    </group>
  );
}

const MARKS = 11;
/** The scale runs three quarters around, open at the bottom. */
const paintDial =
  (hasScreen: boolean): Painter =>
  (canvas, width) => {
    const middle = width / 2;
    canvas.fillStyle = "#0d0e10";
    canvas.fillRect(0, 0, width, width);
    canvas.translate(middle, middle);
    if (hasScreen) {
      canvas.fillStyle = "#b9c7a4";
      canvas.beginPath();
      canvas.arc(0, 0, middle * 0.52, 0, Math.PI * 2);
      canvas.fill();
    }
    canvas.fillStyle = "#e9edf0";
    for (let mark = 0; mark < MARKS; mark++) {
      canvas.save();
      canvas.rotate(mix(-0.75, 0.75, mark / (MARKS - 1)) * Math.PI);
      canvas.fillRect(
        -width * 0.008,
        -middle * 0.92,
        width * 0.016,
        width * 0.08,
      );
      canvas.restore();
    }
  };
const paintGauge = paintDial(false);
const paintSpeedometer = paintDial(true);

function Dial({ radius, hasScreen }: { radius: number; hasScreen: boolean }) {
  const map = usePainting(
    radius * 2,
    radius * 2,
    hasScreen ? paintSpeedometer : paintGauge,
    2600,
  );
  return (
    <mesh>
      <circleGeometry args={[radius, 40]} />
      <PartMaterial tone="screen" map={map} />
    </mesh>
  );
}

const RADIO = { width: 0.262, height: 0.108 };
const paintRadio: Painter = (canvas, width, height) => {
  canvas.fillStyle = "#1b1d20";
  canvas.fillRect(0, 0, width, height);
  const key = (x: number, y: number, w: number, h: number) => {
    canvas.fillStyle = "#3f434a";
    canvas.beginPath();
    canvas.roundRect(x * width, y * height, w * width, h * height, 6);
    canvas.fill();
  };
  canvas.fillStyle = "#050607";
  canvas.fillRect(width * 0.3, height * 0.12, width * 0.4, height * 0.05);
  canvas.textAlign = "center";
  canvas.textBaseline = "middle";
  canvas.font = `600 ${height * 0.12}px Arial, sans-serif`;
  for (const [index, label] of [..."123456789*0#"].entries()) {
    const [column, row] = [index % 3, Math.floor(index / 3)];
    const [x, y] = [0.735 + column * 0.08, 0.13 + row * 0.2];
    key(x, y, 0.068, 0.15);
    canvas.fillStyle = "#dfe3e7";
    canvas.fillText(label, (x + 0.034) * width, (y + 0.08) * height);
  }
  for (let row = 0; row < 4; row++) {
    key(0.04, 0.13 + row * 0.2, 0.1, 0.15);
    key(0.155, 0.13 + row * 0.2, 0.1, 0.15);
  }
  key(0.32, 0.78, 0.16, 0.14);
  key(0.52, 0.78, 0.16, 0.14);
};

const CLIMATE = { width: 0.1, height: 0.034 };
const paintClimate: Painter = (canvas, width, height) => {
  canvas.fillStyle = "#07080a";
  canvas.fillRect(0, 0, width, height);
  canvas.fillStyle = "#e8b25a";
  canvas.textAlign = "center";
  canvas.textBaseline = "middle";
  canvas.font = `600 ${height * 0.5}px Arial, sans-serif`;
  canvas.fillText("22  AUTO  22", width / 2, height / 2, width * 0.9);
};

/** Radio and climate controls below the middle vents. */
function Stack() {
  const radio = usePainting(RADIO.width, RADIO.height, paintRadio, 2600);
  const climate = usePainting(
    CLIMATE.width,
    CLIMATE.height,
    paintClimate,
    2600,
  );
  return (
    <group position={STACK.position} rotation={STACK.rotation}>
      <Pad
        at={[0, 0, -0.02]}
        size={[0.32, 0.3, 0.07]}
        softness={0.22}
        tone="plastic"
      />
      <mesh position={[0, -0.028, 0.017]}>
        <planeGeometry args={[RADIO.width, RADIO.height]} />
        <PartMaterial tone="screen" map={radio} />
      </mesh>
      <Cylinder
        at={[0, -0.028, 0.026]}
        radius={0.02}
        length={0.022}
        axis="z"
        tone="chrome"
      />
      <Pad
        at={[0, -0.128, 0]}
        size={[0.31, 0.08, 0.05]}
        softness={0.25}
        tone="silver"
      />
      <mesh position={[0, -0.128, 0.0265]}>
        <planeGeometry args={[CLIMATE.width, CLIMATE.height]} />
        <PartMaterial tone="screen" map={climate} />
      </mesh>
      <BothSides>
        <group position={[0.105, -0.128, 0.03]}>
          <Cylinder
            at={[0, 0, 0]}
            radius={0.029}
            length={0.022}
            axis="z"
            tone="plastic"
          />
          <Ring
            at={[0, 0, 0.011]}
            radius={0.027}
            thickness={0.0025}
            tone="chrome"
          />
        </group>
      </BothSides>
    </group>
  );
}

export function AirVents() {
  return (
    <>
      <group position={STACK.position} rotation={STACK.rotation}>
        <BothSides>
          <Vent at={[0.075, 0.075, 0.012]} />
        </BothSides>
      </group>
      <BothSides>
        <group position={[0.645, 0.832, 0.43]} rotation={facingDriver(0)}>
          <Vent at={[0, 0, 0]} />
        </group>
      </BothSides>
    </>
  );
}

const slats = [-0.021, -0.007, 0.007, 0.021];

function Vent({ at }: { at: Vec3 }) {
  return (
    <group position={at}>
      <Box
        at={[0, 0, 0]}
        size={[0.122, 0.07, 0.02]}
        radius={0.007}
        tone="gloss"
      />
      {slats.map((y) => (
        <Box
          key={y}
          at={[0, y, 0.011]}
          size={[0.106, 0.004, 0.01]}
          rotation={[0.35, 0, 0]}
          radius={0.001}
          tone="silver"
        />
      ))}
      <Box
        at={[0, 0, 0.015]}
        size={[0.012, 0.022, 0.012]}
        radius={0.003}
        tone="chrome"
      />
    </group>
  );
}
