import { useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ServiceRecord } from "@/data/schema";
import { useFormat } from "@/lib/format";

export function ServiceItems({ record }: { record: ServiceRecord }) {
  const t = useTranslations("service");
  const hasDetails = record.items.some(
    (item) => item.partNumber || item.quantity || item.amount !== undefined,
  );

  if (!hasDetails) {
    return (
      <ul className="list-disc space-y-1 pl-4 marker:text-muted-foreground">
        {record.items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
    );
  }

  const hasAmounts = record.items.some((item) => item.amount !== undefined);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("item")}</TableHead>
          <TableHead>{t("partNumber")}</TableHead>
          <TableHead>{t("quantity")}</TableHead>
          {hasAmounts && (
            <TableHead className="text-right">{t("amount")}</TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {record.items.map((item) => (
          <TableRow key={`${item.name}-${item.partNumber}`}>
            <TableCell className="min-w-48 whitespace-normal">
              {item.name}
            </TableCell>
            <TableCell className="font-mono text-muted-foreground text-xs">
              {item.partNumber ?? "—"}
            </TableCell>
            <TableCell>{item.quantity ?? "—"}</TableCell>
            {hasAmounts && <AmountCell amount={item.amount} />}
          </TableRow>
        ))}
        {record.labor.map((line) => (
          <TableRow key={line.name}>
            <TableCell colSpan={3} className="whitespace-normal">
              {line.name}
              {!record.laborIncludesVat && (
                <span className="text-muted-foreground">
                  {" "}
                  {t("withoutVat")}
                </span>
              )}
            </TableCell>
            <AmountCell amount={line.amount} />
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function AmountCell({ amount }: { amount?: number }) {
  const format = useFormat();
  return (
    <TableCell className="text-right tabular-nums">
      {amount === undefined ? "—" : format.price(amount)}
    </TableCell>
  );
}
