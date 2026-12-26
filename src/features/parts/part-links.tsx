import Link from "next/link";
import { badgeVariants } from "@/components/ui/badge";
import { findPart, type PartId, partPath } from "@/data/parts";

export function PartLinks({ partIds }: { partIds: PartId[] }) {
  if (partIds.length === 0) return null;

  return (
    <ul aria-label="İlgili parçalar" className="flex flex-wrap gap-1.5">
      {partIds.map((partId) => {
        const part = findPart(partId);
        if (!part) return null;
        return (
          <li key={partId}>
            <Link
              href={partPath(part)}
              className={badgeVariants({ variant: "secondary" })}
            >
              {part.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
