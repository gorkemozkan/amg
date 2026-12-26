"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { connectVehicleStorage } from "./vehicle-store";

export function StorageConnection() {
  useEffect(
    () =>
      connectVehicleStorage(() =>
        toast.error("Kayıtlı veriler okunamadı", {
          description:
            "Boş bir kılavuz gösteriliyor. Son yedeğini geri yükleyebilirsin.",
          duration: Number.POSITIVE_INFINITY,
        }),
      ),
    [],
  );
  return null;
}
