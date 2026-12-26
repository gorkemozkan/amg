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
import { formatDate } from "@/lib/format";

type RestoreDialogProps = { backup: Backup; onClose: () => void };

export function RestoreDialog({ backup, onClose }: RestoreDialogProps) {
  const { data, exportedAt } = backup;
  const contents = [
    `${data.serviceRecords.length} servis`,
    `${data.issues.length} arıza`,
    `${data.tasks.length} iş`,
    `${data.priceNotes.length} fiyat notu`,
  ].join(", ");

  const restore = () => {
    replaceVehicleData(data);
    toast.success("Yedek geri yüklendi");
  };

  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Yedek geri yüklensin mi?</AlertDialogTitle>
          <AlertDialogDescription>
            {formatDate(exportedAt.slice(0, 10))} tarihli yedekte {contents}{" "}
            var. Şu anki kayıtların tamamı bunlarla değiştirilir.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Vazgeç</AlertDialogCancel>
          <AlertDialogAction onClick={restore}>Geri yükle</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
