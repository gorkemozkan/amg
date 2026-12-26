import { Panel } from "@/components/panel";
import { Button } from "@/components/ui/button";
import { replaceVehicleData } from "@/data/actions";
import { exampleData } from "@/data/example-data";
import { hasRecords } from "@/data/starter-data";
import { useIsStorageLoaded, useVehicleStore } from "@/data/vehicle-store";
import { openRecordForm } from "@/features/record-forms/record-form-store";

/** The first steps, shown until the owner has entered something. */
export function Welcome() {
  const isLoaded = useIsStorageLoaded();
  const isEmpty = !useVehicleStore(hasRecords);
  if (!isLoaded || !isEmpty) return null;

  return (
    <Panel
      title="Kendi C180'inle başla"
      description="Kayıtların yalnızca bu tarayıcıda durur. Yedeğin varsa sol alttaki Yedekleme menüsünden yükle."
    >
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => openRecordForm({ kind: "vehicle" })}>
          Aracını tanıt
        </Button>
        <Button
          variant="outline"
          onClick={() => openRecordForm({ kind: "mileage" })}
        >
          Kilometreyi gir
        </Button>
        <Button variant="ghost" onClick={() => replaceVehicleData(exampleData)}>
          Örnek kayıtlarla dene
        </Button>
      </div>
    </Panel>
  );
}
