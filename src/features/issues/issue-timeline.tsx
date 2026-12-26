import { MessageSquare, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";
import type { TimelineEntry } from "@/data/issue-timeline";
import { useFormat } from "@/lib/format";

export function IssueTimeline({ entries }: { entries: TimelineEntry[] }) {
  const t = useTranslations("issues");
  const format = useFormat();
  if (entries.length === 0) return null;

  return (
    <section>
      <h2 className="font-medium">{t("timeline")}</h2>
      <ol className="mt-4 ml-4 space-y-6 border-l text-sm">
        {entries.map(({ kind, date, text, details, mileage }) => (
          <li key={`${kind} ${date} ${text}`} className="relative pl-8">
            <span
              aria-hidden
              className="absolute top-0 -left-4 grid size-8 place-items-center rounded-full border bg-muted text-muted-foreground [&_svg]:size-4"
            >
              {kind === "service" ? <Wrench /> : <MessageSquare />}
            </span>
            <p className="flex flex-wrap gap-x-2 pt-1.5 text-muted-foreground text-xs">
              {kind === "service" && <span>{t("service")}</span>}
              <time dateTime={date}>{format.date(date)}</time>
              {mileage && <span>{format.mileage(mileage)}</span>}
            </p>
            <p className="mt-1 max-w-prose whitespace-pre-line">{text}</p>
            {details && (
              <p className="mt-0.5 max-w-prose text-muted-foreground">
                {details}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
