import type { VehicleData } from "./schema";

/**
 * What a new owner starts with: the usual figures of a W204 C180 Kompressor
 * and no records. The specs stay unverified until checked on the actual car.
 */
export const starterData: VehicleData = {
  vehicle: {
    name: "C180 Kompressor",
    trim: "AMG Sport Paketi",
    vin: "",
    plate: "",
    purchasedOn: null,
    mileage: null,
    warning:
      "Bu kılavuz M271 motorlu, kompresörlü C180'i anlatır; turbolu ve direkt enjeksiyonlu (CGI) motorlarda bazı parçalar farklıdır. AMG Sport Paketi görünümü, tekerlekleri ve tamponları değiştirir, motor standart C180 motorudur. Parça almadan önce numarasını şasi numaranla doğrula.",
    specs: [
      { label: "Kasa", value: "W204 sedan, makyajsız", verified: false },
      {
        label: "Motor",
        value: "M271.910 · 1597 cc, mekanik kompresör, port enjeksiyon",
        verified: false,
      },
      { label: "Güç / tork", value: "156 PS · 230 Nm", verified: false },
      { label: "Zamanlama", value: "Triger zinciri", verified: false },
      {
        label: "Şanzıman",
        value: "Otomatik, 5G-Tronic 722.6",
        verified: false,
      },
      { label: "Çekiş", value: "Arkadan itiş", verified: false },
      {
        label: "Lastikler",
        value: "Ön 225/45 R17 · arka 245/40 R17",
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

export function hasRecords(data: VehicleData): boolean {
  return (
    data.vehicle.mileage !== null ||
    data.serviceRecords.length > 0 ||
    data.issues.length > 0 ||
    data.tasks.length > 0 ||
    data.priceNotes.length > 0
  );
}
