import { cn } from "@/lib/utils";

type StatusDotProps = { label: string; dotClass: string };

export function StatusDot({ label, dotClass }: StatusDotProps) {
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={cn("size-2 shrink-0 rounded-full", dotClass)}
    />
  );
}
