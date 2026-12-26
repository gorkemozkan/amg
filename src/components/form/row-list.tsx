import { Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { FieldLegend, FieldSet } from "@/components/ui/field";

type RowListProps = {
  title: string;
  addLabel: string;
  onAdd: () => void;
  children: ReactNode;
};

/** A titled group of repeatable rows with an add button. */
export function RowList({ title, addLabel, onAdd, children }: RowListProps) {
  return (
    <FieldSet>
      <FieldLegend variant="label">{title}</FieldLegend>
      {children}
      <Button type="button" variant="outline" size="sm" onClick={onAdd}>
        <Plus />
        {addLabel}
      </Button>
    </FieldSet>
  );
}

type RowProps = { onRemove: () => void; children: ReactNode };

export function Row({ onRemove, children }: RowProps) {
  const t = useTranslations("form");
  return (
    <div className="relative rounded-lg border p-3 pr-12">
      {children}
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={t("removeRow")}
        className="absolute top-2 right-2 text-muted-foreground"
        onClick={onRemove}
      >
        <Trash2 />
      </Button>
    </div>
  );
}
