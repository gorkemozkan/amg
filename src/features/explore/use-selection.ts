import { useParams } from "next/navigation";
import { findPart, findSystem } from "@/data/parts";
import type { Selection } from "@/scene/core/part-mode";

/** The address decides what is selected, so every part has its own link. */
export function useSelection(): Selection {
  const { path = [] } = useParams<{ path?: string[] }>();
  const [systemId = "", partId = ""] = path;
  return { systemId: findSystem(systemId)?.id, partId: findPart(partId)?.id };
}
