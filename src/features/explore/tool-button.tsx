import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type ToolButtonProps = {
  icon: LucideIcon;
  label: string;
  hint: string;
  /** Leave out for buttons that do something once. */
  isActive?: boolean;
  isDisabled?: boolean;
  onClick: () => void;
};

export function ToolButton({
  icon: Icon,
  label,
  hint,
  isActive,
  isDisabled = false,
  onClick,
}: ToolButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant={isActive ? "secondary" : "ghost"}
          aria-pressed={isActive}
          // Unlike `disabled`, this keeps the hint reachable.
          aria-disabled={isDisabled}
          onClick={isDisabled ? undefined : onClick}
          className={cn(
            !isActive && "text-muted-foreground",
            isDisabled && "opacity-50",
          )}
        >
          <Icon className="max-sm:hidden" />
          {label}
        </Button>
      </TooltipTrigger>
      <TooltipContent sideOffset={8}>{hint}</TooltipContent>
    </Tooltip>
  );
}
