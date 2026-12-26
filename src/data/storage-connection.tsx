"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect } from "react";
import { toast } from "sonner";
import { connectVehicleStorage } from "./vehicle-store";

export function StorageConnection() {
  const t = useTranslations("app");
  const locale = useLocale();

  useEffect(
    () =>
      connectVehicleStorage(locale, () =>
        toast.error(t("unreadable"), {
          description: t("unreadableHint"),
          duration: Number.POSITIVE_INFINITY,
        }),
      ),
    [locale, t],
  );
  return null;
}
