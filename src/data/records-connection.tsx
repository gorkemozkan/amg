"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect } from "react";
import { toast } from "sonner";
import { connectAccount, syncRecords } from "./account/account";
import { connectVehicleStorage } from "./vehicle-store";

/** Connects the screens to the saved records and reports what goes wrong. */
export function RecordsConnection() {
  const t = useTranslations();
  const locale = useLocale();

  useEffect(() => {
    const events = {
      locale,
      onUnreadable: () =>
        toast.error(t("app.unreadable"), {
          description: t("app.unreadableHint"),
          duration: Number.POSITIVE_INFINITY,
        }),
      onSyncError: () =>
        toast.error(t("app.syncError"), {
          id: "sync-error",
          description: t("app.syncErrorHint"),
          action: { label: t("app.tryAgain"), onClick: syncRecords },
          duration: Number.POSITIVE_INFINITY,
        }),
      onRecordsMoved: () => toast.success(t("account.moved")),
    };
    const disconnectStorage = connectVehicleStorage(events);
    const disconnectAccount = connectAccount(events);
    return () => {
      disconnectStorage();
      disconnectAccount();
    };
  }, [locale, t]);

  return null;
}
