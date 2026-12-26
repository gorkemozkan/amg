import { shaderMaterial } from "@react-three/drei";
import { extend, type ThreeElement } from "@react-three/fiber";
import { Color, DoubleSide } from "three";

/** Clear when faced head-on and brighter towards the edges, like an x-ray. */
const XrayMaterial = shaderMaterial(
  { color: new Color("#9fb4c8"), strength: 1 },
  /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vView;
    void main() {
      vec4 localPosition = vec4(position, 1.0);
      vec3 localNormal = normal;
      #ifdef USE_INSTANCING
        localPosition = instanceMatrix * localPosition;
        localNormal = mat3(instanceMatrix) * localNormal;
      #endif
      vec4 viewPosition = modelViewMatrix * localPosition;
      vNormal = normalize(normalMatrix * localNormal);
      vView = normalize(-viewPosition.xyz);
      gl_Position = projectionMatrix * viewPosition;
    }
  `,
  /* glsl */ `
    uniform vec3 color;
    uniform float strength;
    varying vec3 vNormal;
    varying vec3 vView;
    void main() {
      float edge = 1.0 - abs(dot(normalize(vNormal), normalize(vView)));
      gl_FragColor = vec4(color, strength * (0.03 + 0.6 * pow(edge, 2.6)));
    }
  `,
);

extend({ XrayMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    xrayMaterial: ThreeElement<typeof XrayMaterial>;
  }
}

type XrayProps = Pick<ThreeElement<typeof XrayMaterial>, "userData"> & {
  strength: number;
};

export function Xray({ strength, userData }: XrayProps) {
  return (
    <xrayMaterial
      strength={strength}
      userData={userData}
      transparent
      depthWrite={false}
      side={DoubleSide}
    />
  );
}
