import {
  CamshaftAdjusters,
  ChainGuides,
  ChainTensioner,
  CrankSprocket,
  TimingChain,
} from "../engine/timing-drive";
import { engineOrigin } from "./layout";
import type { SystemModel } from "./types";

export const timing: SystemModel<"timing"> = {
  origin: engineOrigin,
  parts: {
    "timing-chain": TimingChain,
    "timing-chain-tensioner": ChainTensioner,
    "timing-chain-guides": ChainGuides,
    "camshaft-adjusters": CamshaftAdjusters,
    "crankshaft-sprocket": CrankSprocket,
  },
};
