"use client";

import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";
import { EmptyNote } from "@/components/empty-note";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { CostGroup } from "@/data/costs";
import { formatDate, formatRoundPrice } from "@/lib/format";

const chartConfig = {
  total: { label: "Tutar", color: "var(--chart-1)" },
} satisfies ChartConfig;

export function MonthlyChart({ months }: { months: CostGroup[] }) {
  if (months.length === 0) {
    return <EmptyNote>Tutarı girilmiş servis yok.</EmptyNote>;
  }

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-60 w-full">
      <BarChart accessibilityLayer data={months} margin={{ top: 24 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="key"
          tickFormatter={formatDate}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelFormatter={(label) => formatDate(String(label))}
              formatter={(value) => formatRoundPrice(Number(value))}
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
            formatter={(value) => formatRoundPrice(Number(value))}
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
