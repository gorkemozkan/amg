import Link from "next/link";
import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

type StatCardProps = {
  href: string;
  label: string;
  value: string;
  detail: string;
  /** Shown in the corner, above the link that covers the card. */
  badge?: ReactNode;
};

export function StatCard({ href, label, value, detail, badge }: StatCardProps) {
  return (
    <Card className="relative transition-colors hover:bg-accent/60">
      <CardContent>
        <div className="flex h-5 items-center justify-between gap-2">
          <Link
            href={href}
            className="text-muted-foreground text-sm after:absolute after:inset-0"
          >
            {label}
          </Link>
          <div className="relative">{badge}</div>
        </div>
        <p className="mt-2 font-semibold text-2xl tabular-nums tracking-tight">
          {value}
        </p>
        <p className="mt-3 truncate text-muted-foreground text-sm">{detail}</p>
      </CardContent>
    </Card>
  );
}
