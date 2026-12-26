import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import type { PartSpec } from "@/data/parts";
import { useText } from "@/i18n/text";

export function SpecList({ specs }: { specs: readonly PartSpec[] }) {
  const t = useTranslations("common");
  const text = useText();
  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
      {specs.map(({ label, value, verified }) => (
        <div key={text(label)} className="min-w-0 space-y-1">
          <dt className="text-muted-foreground text-sm">{text(label)}</dt>
          <dd className="flex flex-wrap items-center gap-2 font-medium text-sm">
            <span className="min-w-0 wrap-break-word">{text(value)}</span>
            {!verified && (
              <Badge variant="outline" className="text-muted-foreground">
                {t("unverified")}
              </Badge>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
