import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  type AssemblyId,
  containsSelection,
  findAssembly,
} from "@/scene/close-up/assemblies";
import {
  type CloseUp,
  changeEngine,
  startingCloseUps,
} from "@/scene/close-up/close-up";
import type { Selection } from "@/scene/core/part-mode";

/** A close-up follows the selection to other assemblies, or closes. */
export function useCloseUp(selection: Selection) {
  const router = useRouter();
  const [stored, setStored] = useState<CloseUp | null>(null);
  const closeUp = stored && followSelection(stored, selection);

  function open(assembly: AssemblyId) {
    setStored(startCloseUp(assembly));
    if (!containsSelection(assembly, selection)) {
      router.push("/explore", { scroll: false });
    }
  }

  return { closeUp, open, close: () => setStored(null), change: setStored };
}

function followSelection(
  closeUp: CloseUp,
  selection: Selection,
): CloseUp | null {
  if (containsSelection(closeUp.assembly, selection)) return closeUp;
  const next = findAssembly(selection);
  return next ? startCloseUp(next) : null;
}

function startCloseUp(assembly: AssemblyId): CloseUp {
  const prefersStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { ...startingCloseUps[assembly], isRunning: !prefersStill };
}

/** Applies a change that every assembly understands. */
export function changeShared(
  closeUp: CloseUp,
  change: Partial<Pick<CloseUp, "isRunning" | "rpm" | "explode">>,
): CloseUp {
  return closeUp.assembly === "engine"
    ? changeEngine(closeUp, change)
    : { ...closeUp, ...change };
}
