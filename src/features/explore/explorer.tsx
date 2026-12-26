"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { getPartStatus, type PartStatus } from "@/data/part-status";
import { findPart, type PartId, partPath, parts } from "@/data/parts";
import { useVehicleStore } from "@/data/vehicle-store";
import { useText } from "@/i18n/text";
import { cn } from "@/lib/utils";
import { CloseUpMenu } from "./close-up/close-up-menu";
import { CloseUpPanel } from "./close-up/close-up-panel";
import { useCloseUp } from "./close-up/use-close-up";
import { PartSearch } from "./part-search";
import { SceneMessage } from "./scene-message";
import { SceneToolbar, type SceneView } from "./scene-toolbar";
import { StatusLegend } from "./status-legend";
import { useSelection } from "./use-selection";

const VehicleScene = dynamic(loadScene, {
  ssr: false,
  loading: () => <SceneMessage message="loading" />,
});

async function loadScene() {
  const { default: WebGL } = await import(
    "three/examples/jsm/capabilities/WebGL.js"
  );
  return WebGL.isWebGL2Available()
    ? import("@/scene/vehicle-scene")
    : { default: SceneUnsupported };
}

function SceneUnsupported() {
  return <SceneMessage message="unsupported" />;
}

export function Explorer() {
  const t = useTranslations("explore");
  const text = useText();
  const router = useRouter();
  const selection = useSelection();
  const {
    closeUp,
    open: openCloseUp,
    close: closeCloseUp,
    change: changeCloseUp,
  } = useCloseUp(selection);
  const statuses = usePartStatuses();
  const plate = useVehicleStore((state) => state.vehicle.plate);
  const [view, setView] = useState<SceneView>({
    xray: true,
    isolate: false,
    showsStatus: false,
  });
  const [resetCount, setResetCount] = useState(0);
  const [hoveredPartId, setHoveredPartId] = useState<PartId | null>(null);

  const hasSelection = Boolean(selection.systemId);
  const hoveredPart = hoveredPartId && findPart(hoveredPartId);

  function selectPart(partId: PartId) {
    router.push(partPath(findPart(partId)), { scroll: false });
  }

  return (
    <section
      aria-label={t("scene")}
      className={cn(
        "flex min-w-0 flex-col border-b bg-background lg:flex-1 lg:border-b-0",
        // The controls would leave no room for the panel on a phone.
        !closeUp && "max-lg:sticky max-lg:top-14 max-lg:z-5",
      )}
    >
      <div className="relative h-[46svh] bg-[radial-gradient(circle_at_50%_40%,var(--muted),var(--background)_70%)] lg:h-auto lg:min-h-0 lg:flex-1">
        <div className="absolute inset-0">
          <VehicleScene
            state={{
              selection,
              xray: view.xray,
              isolate: view.isolate && hasSelection,
              statuses: view.showsStatus ? statuses : null,
              hoveredPartId,
              closeUp,
              plate,
            }}
            resetCount={resetCount}
            onSelect={selectPart}
            onHover={setHoveredPartId}
          />
        </div>

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <PartSearch />
          <CloseUpMenu
            current={closeUp?.assembly}
            onOpen={openCloseUp}
            onClose={closeCloseUp}
          />
        </div>
        {hoveredPart && (
          <p className="pointer-events-none absolute top-3 right-3 rounded-lg border bg-background/80 px-2.5 py-1.5 text-sm backdrop-blur">
            {text(hoveredPart.name)}
          </p>
        )}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col items-center gap-3 *:pointer-events-auto">
          {view.showsStatus && (
            <div className="self-start rounded-lg bg-background/70 px-2 py-1.5 backdrop-blur">
              <StatusLegend />
            </div>
          )}
          <SceneToolbar
            view={view}
            hasSelection={hasSelection}
            isCloseUp={closeUp !== null}
            onChange={(change) => setView({ ...view, ...change })}
            onResetCamera={() => setResetCount(resetCount + 1)}
          />
        </div>
      </div>
      {closeUp && <CloseUpPanel closeUp={closeUp} onChange={changeCloseUp} />}
    </section>
  );
}

function usePartStatuses(): Record<PartId, PartStatus> {
  const data = useVehicleStore();
  return useMemo(
    () =>
      Object.fromEntries(
        parts.map((part) => [part.id, getPartStatus(part.id, data)]),
      ) as Record<PartId, PartStatus>,
    [data],
  );
}
