import { Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** Text to take elsewhere, such as a link or a key. */
export function CopyField({ label, value }: { label: string; value: string }) {
  const t = useTranslations("common");
  const id = useId();

  const copy = () =>
    navigator.clipboard.writeText(value).then(
      () => toast.success(t("copied")),
      () => toast.error(t("copyFailed")),
    );

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex gap-2">
        <Input
          id={id}
          readOnly
          value={value}
          className="font-mono text-xs"
          onFocus={(event) => event.target.select()}
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={t("copy", { label })}
          onClick={copy}
        >
          <Copy />
        </Button>
      </div>
    </Field>
  );
}
