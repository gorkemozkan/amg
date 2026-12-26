import { type UseFormReturn, useWatch } from "react-hook-form";
import { TextField } from "@/components/form/text-field";
import { Button } from "@/components/ui/button";
import { itemizedTotal } from "@/data/costs";
import type { ServiceRecord } from "@/data/schema";
import { formatDecimal, parseDecimal } from "@/lib/decimal";
import { formatPrice } from "@/lib/format";
import type { ServiceFormValues } from "./service-form-schema";

type ServiceTotalFieldProps = {
  form: UseFormReturn<ServiceFormValues, unknown, Omit<ServiceRecord, "id">>;
};

export function ServiceTotalField({ form }: ServiceTotalFieldProps) {
  const { control, setValue } = form;
  const [items, labor, laborIncludesVat, total] = useWatch({
    control,
    name: ["items", "labor", "laborIncludesVat", "total"],
  });

  const linesTotal = itemizedTotal({
    items: items.map((item) => ({
      amount: parseDecimal(item.amount) ?? undefined,
    })),
    labor: labor.map((line) => ({ amount: parseDecimal(line.amount) ?? 0 })),
    laborIncludesVat,
  });
  const canSuggest = linesTotal && linesTotal !== parseDecimal(total);

  return (
    <div className="space-y-2">
      <TextField
        control={control}
        name="total"
        label="Ödenen toplam"
        inputMode="decimal"
        placeholder="12.400"
      />
      {canSuggest ? (
        <p className="flex items-center gap-2 text-muted-foreground">
          Satırların toplamı {formatPrice(linesTotal)}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setValue("total", formatDecimal(linesTotal), {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          >
            Bunu yaz
          </Button>
        </p>
      ) : null}
    </div>
  );
}
