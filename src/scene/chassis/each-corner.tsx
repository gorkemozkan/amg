import type { ReactNode } from "react";
import { type Corner, corners } from "./road";

export const cornerKey = ({ axle, side }: Corner) => `${axle}${side}`;
/** Draws the same parts at all four wheels. */
export const eachCorner = (
  Component: (props: { corner: Corner }) => ReactNode,
) =>
  function EachCorner() {
    return corners.map((corner) => (
      <Component key={cornerKey(corner)} corner={corner} />
    ));
  };
