import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { replaceVehicleData } from "@/data/actions";
import type { Backup } from "@/data/backup";
import { useFormat } from "@/lib/format";

type RestoreDialogProps = { backup: Backup; onClose: () => void };

export function RestoreDialog({ backup, onClose }: RestoreDialogProps) {
  const t = useTranslations();
  const format = useFormat();
  const { data, exportedAt } = backup;
  const restore = () => {
    replaceVehicleData(data);
    toast.success(t("backup.restored"));
  };

  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("backup.restoreTitle")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("backup.restoreDescription", {
              date: format.date(exportedAt.slice(0, 10)),
              services: data.serviceRecords.length,
              issues: data.issues.length,
              tasks: data.tasks.length,
              priceNotes: data.priceNotes.length,
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
          <AlertDialogAction onClick={restore}>
            {t("backup.restore")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
