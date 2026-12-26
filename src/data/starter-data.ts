import { type Locale, routing } from "@/i18n/routing";
import { type VehicleData, vehicleDataSchema } from "./schema";

/**
 * What a new owner starts with: the usual figures of a W204 C180 Kompressor
 * and no records. The specs stay unverified until checked on the actual car.
 */
export function createStarterData(locale: Locale): VehicleData {
  const say = (tr: string, en: string) => ({ tr, en })[locale];

  return {
    vehicle: {
      name: "C180 Kompressor",
      trim: say("AMG Sport Paketi", "AMG Sport Package"),
      vin: "",
      plate: "",
      purchasedOn: null,
      mileage: null,
      warning: say(
        "Bu kılavuz M271 motorlu, kompresörlü C180'i anlatır; turbolu ve direkt enjeksiyonlu (CGI) motorlarda bazı parçalar farklıdır. AMG Sport Paketi görünümü, tekerlekleri ve tamponları değiştirir, motor standart C180 motorudur. Parça almadan önce numarasını şasi numaranla doğrula.",
        "This guide covers the supercharged C180 with the M271 engine; some parts differ on turbocharged and direct injection (CGI) engines. The AMG Sport Package changes the looks, wheels and bumpers; the engine is the standard C180 engine. Check part numbers against your VIN before buying.",
      ),
      specs: [
        {
          label: say("Kasa", "Body"),
          value: say("W204 sedan, makyajsız", "W204 saloon, pre-facelift"),
          verified: false,
        },
        {
          label: say("Motor", "Engine"),
          value: say(
            "M271.910 · 1597 cc, mekanik kompresör, port enjeksiyon",
            "M271.910 · 1597 cc, supercharger, port injection",
          ),
          verified: false,
        },
        {
          label: say("Güç / tork", "Power / torque"),
          value: say("156 PS · 230 Nm", "156 hp · 230 Nm"),
          verified: false,
        },
        {
          label: say("Zamanlama", "Timing"),
          value: say("Triger zinciri", "Timing chain"),
          verified: false,
        },
        {
          label: say("Şanzıman", "Gearbox"),
          value: say("Otomatik, 5G-Tronic 722.6", "Automatic, 5G-Tronic 722.6"),
          verified: false,
        },
        {
          label: say("Çekiş", "Drive"),
          value: say("Arkadan itiş", "Rear-wheel drive"),
          verified: false,
        },
        {
          label: say("Lastikler", "Tyres"),
          value: say(
            "Ön 225/45 R17 · arka 245/40 R17",
            "Front 225/45 R17 · rear 245/40 R17",
          ),
          verified: false,
        },
      ],
    },
    serviceRecords: [],
    issues: [],
    tasks: [],
    priceNotes: [],
    qualityRules: [],
  };
}

/** True until the owner enters anything, whatever language it started in. */
export function isUntouched(data: VehicleData): boolean {
  const current = JSON.stringify(vehicleDataSchema.parse(data));
  return routing.locales.some(
    (locale) => JSON.stringify(createStarterData(locale)) === current,
  );
}

export function hasRecords(data: VehicleData): boolean {
  return (
    data.vehicle.mileage !== null ||
    data.serviceRecords.length > 0 ||
    data.issues.length > 0 ||
    data.tasks.length > 0 ||
    data.priceNotes.length > 0
  );
}
