import type { FormEventHandler, ReactNode } from "react";
import { ConfirmButton } from "@/components/confirm-button";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type FormSheetProps = {
  title: string;
  description: string;
  /** While true, clicking outside or pressing Escape does not close it. */
  isDirty: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onClose: () => void;
  onDelete?: () => void;
  children: ReactNode;
};

export function FormSheet({
  title,
  description,
  isDirty,
  onSubmit,
  onClose,
  onDelete,
  children,
}: FormSheetProps) {
  const keepUnsavedChanges = (event: Event) => {
    if (isDirty) event.preventDefault();
  };

  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-xl"
        onInteractOutside={keepUnsavedChanges}
        onEscapeKeyDown={keepUnsavedChanges}
      >
        <SheetHeader className="border-b">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <form
          onSubmit={onSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          <FieldGroup className="flex-1 overflow-y-auto p-4">
            {children}
          </FieldGroup>
          <SheetFooter className="flex-row border-t">
            {onDelete && (
              <ConfirmButton
                label="Sil"
                title="Bu kayıt silinsin mi?"
                description="Silinen kayıt geri getirilemez. Gerekirse önce yedek indir."
                onConfirm={onDelete}
              />
            )}
            <Button
              type="button"
              variant="outline"
              className="ml-auto"
              onClick={onClose}
            >
              Vazgeç
            </Button>
            <Button type="submit">Kaydet</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
