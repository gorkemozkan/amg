import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import type { TimelineEntry } from "@/data/issue-timeline";
import { useFormat } from "@/lib/format";

export function IssueTimeline({ entries }: { entries: TimelineEntry[] }) {
  const t = useTranslations("issues");
  const format = useFormat();
  if (entries.length === 0) return null;

  return (
    <div>
      <h3 className="font-medium">{t("timeline")}</h3>
      <ol className="mt-3 ml-1 space-y-4 border-l">
        {entries.map(({ kind, date, text, details, mileage }) => (
          <li key={`${kind} ${date} ${text}`} className="relative pl-5">
            <span
              aria-hidden
              className="absolute top-1.5 -left-1 size-2 rounded-full bg-muted-foreground"
            />
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground text-xs">
              <time dateTime={date}>{format.date(date)}</time>
              {mileage && <span>{format.mileage(mileage)}</span>}
              {kind === "service" && (
                <Badge variant="outline">{t("service")}</Badge>
              )}
            </p>
            <p className="mt-1 max-w-prose">{text}</p>
            {details && (
              <p className="max-w-prose text-muted-foreground">{details}</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
