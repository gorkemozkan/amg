import { useLocale, useTranslations } from "next-intl";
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
import { deleteMediaFiles } from "@/data/account/issue-media";
import { replaceVehicleData } from "@/data/actions";
import { createStarterData } from "@/data/starter-data";
import { useVehicleStore } from "@/data/vehicle-store";

export function ClearDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations();
  const locale = useLocale();
  const clear = () => {
    const { issues } = useVehicleStore.getState();
    void deleteMediaFiles(issues.flatMap(({ media }) => media));
    replaceVehicleData(createStarterData(locale));
    toast.success(t("backup.cleared"));
  };

  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("backup.clearTitle")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("backup.clearDescription")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={clear}>
            {t("backup.clear")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
