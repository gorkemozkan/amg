"use client";

import { useTranslations } from "next-intl";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";
import { EmptyNote } from "@/components/empty-note";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { CostGroup } from "@/data/costs";
import { useFormat } from "@/lib/format";

export function MonthlyChart({ months }: { months: CostGroup[] }) {
  const t = useTranslations("costs");
  const format = useFormat();
  const chartConfig = {
    total: { label: t("amount"), color: "var(--chart-1)" },
  } satisfies ChartConfig;

  if (months.length === 0) {
    return <EmptyNote>{t("noAmounts")}</EmptyNote>;
  }

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-60 w-full">
      <BarChart accessibilityLayer data={months} margin={{ top: 24 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="key"
          tickFormatter={format.date}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelFormatter={(label) => format.date(String(label))}
              formatter={(value) => format.roundPrice(Number(value))}
            />
          }
        />
        <Bar
          dataKey="total"
          fill="var(--color-total)"
          radius={8}
          maxBarSize={72}
          isAnimationActive={false}
        >
          <LabelList
            dataKey="total"
            position="top"
            className="fill-foreground"
            formatter={(value) => format.roundPrice(Number(value))}
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
