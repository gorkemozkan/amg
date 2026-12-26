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
import { starterData } from "@/data/starter-data";

export function ClearDialog({ onClose }: { onClose: () => void }) {
  const clear = () => {
    replaceVehicleData(starterData);
    toast.success("Tüm kayıtlar silindi");
  };

  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Tüm kayıtlar silinsin mi?</AlertDialogTitle>
          <AlertDialogDescription>
            Araç künyesi, servisler, arızalar, işler ve fiyat notları silinir.
            Geri almak için önce bir yedek indir.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Vazgeç</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={clear}>
            Tümünü sil
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
