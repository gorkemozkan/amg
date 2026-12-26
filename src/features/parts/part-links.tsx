import Link from "next/link";
import { useTranslations } from "next-intl";
import { badgeVariants } from "@/components/ui/badge";
import { findPart, type PartId, partPath } from "@/data/parts";
import { useText } from "@/i18n/text";

export function PartLinks({ partIds }: { partIds: PartId[] }) {
  const t = useTranslations("common");
  const text = useText();
  if (partIds.length === 0) return null;

  return (
    <ul aria-label={t("relatedParts")} className="flex flex-wrap gap-1.5">
      {partIds.map((partId) => {
        const part = findPart(partId);
        return (
          <li key={partId}>
            <Link
              href={partPath(part)}
              className={badgeVariants({ variant: "secondary" })}
            >
              {text(part.name)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
