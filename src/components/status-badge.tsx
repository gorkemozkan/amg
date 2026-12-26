import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = { label: string; dotClass: string };

export function StatusBadge({ label, dotClass }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className="gap-1.5 text-muted-foreground">
      <span aria-hidden className={cn("size-1.5 rounded-full", dotClass)} />
      {label}
    </Badge>
  );
}
