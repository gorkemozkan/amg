"use client";

import { DatabaseBackup, Download, Trash2, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ChangeEvent, useRef, useState } from "react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { type Backup, parseBackup, serializeBackup } from "@/data/backup";
import { useVehicleStore } from "@/data/vehicle-store";
import { downloadJson } from "@/lib/download";
import { today } from "@/lib/today";
import { ClearDialog } from "./clear-dialog";
import { RestoreDialog } from "./restore-dialog";

export function BackupMenu() {
  const t = useTranslations("backup");
  const fileInput = useRef<HTMLInputElement>(null);
  const [backup, setBackup] = useState<Backup | null>(null);
  const [isClearing, setIsClearing] = useState(false);

  const readFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    const parsed = parseBackup(await file.text());
    input.value = ""; // Lets the same file be chosen again.
    if (parsed) setBackup(parsed);
    else toast.error(t("invalid"));
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton tooltip={t("menu")}>
            <DatabaseBackup />
            <span>{t("menu")}</span>
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start" className="w-auto">
          <DropdownMenuItem
            onSelect={() => {
              downloadBackup();
              toast.success(t("downloaded"));
            }}
          >
            <Download />
            {t("download")}
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => fileInput.current?.click()}>
            <Upload />
            {t("restoreMenu")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setIsClearing(true)}
          >
            <Trash2 />
            {t("clearMenu")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <input
        ref={fileInput}
        type="file"
        accept="application/json,.json"
        aria-label={t("file")}
        className="hidden"
        onChange={readFile}
      />
      {backup && (
        <RestoreDialog backup={backup} onClose={() => setBackup(null)} />
      )}
      {isClearing && <ClearDialog onClose={() => setIsClearing(false)} />}
    </>
  );
}

function downloadBackup() {
  const content = serializeBackup(useVehicleStore.getState(), new Date());
  downloadJson(`forged-backup-${today()}.json`, content);
}
