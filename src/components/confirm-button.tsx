import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type ConfirmButtonProps = {
  /** Shown instead of the label where space is tight. */
  icon?: ReactNode;
  label: string;
  title: string;
  description: string;
  onConfirm: () => void;
};

/** A destructive button that asks before it acts. */
export function ConfirmButton({
  icon,
  label,
  title,
  description,
  onConfirm,
}: ConfirmButtonProps) {
  const t = useTranslations("common");
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {icon ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={label}
          >
            {icon}
          </Button>
        ) : (
          <Button type="button" variant="destructive">
            {label}
          </Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onConfirm}>
            {label}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
