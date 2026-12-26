"use client";

import { DatabaseBackup, Download, Trash2, Upload } from "lucide-react";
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
    else toast.error("Bu dosya geçerli bir yedek değil");
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton>
            <DatabaseBackup />
            Yedekleme
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start">
          <DropdownMenuItem onSelect={downloadBackup}>
            <Download />
            Yedek indir
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => fileInput.current?.click()}>
            <Upload />
            Yedekten geri yükle
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setIsClearing(true)}
          >
            <Trash2 />
            Tüm kayıtları sil
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <input
        ref={fileInput}
        type="file"
        accept="application/json,.json"
        aria-label="Yedek dosyası"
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
  downloadJson(`c180-yedek-${today()}.json`, content);
  toast.success("Yedek indirildi");
}
