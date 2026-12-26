import { useLocale, useTranslations } from "next-intl";
import { Panel } from "@/components/panel";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/data/account/account";
import { replaceVehicleData } from "@/data/actions";
import { createExampleData } from "@/data/example-data";
import { hasRecords } from "@/data/starter-data";
import { useIsStorageLoaded, useVehicleStore } from "@/data/vehicle-store";
import { openRecordForm } from "@/features/record-forms/record-form-store";

/** The first steps, shown until the owner has entered something. */
export function Welcome() {
  const t = useTranslations("overview");
  const locale = useLocale();
  const isLoaded = useIsStorageLoaded();
  const { account } = useAccount();
  const isEmpty = !useVehicleStore(hasRecords);
  if (!isLoaded || !isEmpty) return null;

  return (
    <Panel
      title={t("welcome")}
      description={t(account ? "welcomeAccountHint" : "welcomeHint")}
    >
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => openRecordForm({ kind: "vehicle" })}>
          {t("enterVehicle")}
        </Button>
        <Button
          variant="outline"
          onClick={() => openRecordForm({ kind: "mileage" })}
        >
          {t("enterMileage")}
        </Button>
        <Button
          variant="ghost"
          onClick={() => replaceVehicleData(createExampleData(locale))}
        >
          {t("tryExample")}
        </Button>
      </div>
    </Panel>
  );
}
