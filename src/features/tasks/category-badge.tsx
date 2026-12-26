import {
  Armchair,
  CarFront,
  type LucideIcon,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@/data/schema";

type Category = Task["category"];

export const categoryIcons: Record<Category, LucideIcon> = {
  mechanical: Wrench,
  exterior: CarFront,
  interior: Armchair,
  electrical: Zap,
  cleaning: Sparkles,
};

const categoryClasses: Record<Category, string> = {
  mechanical: "bg-category-mechanical/15 text-category-mechanical",
  exterior: "bg-category-exterior/15 text-category-exterior",
  interior: "bg-category-interior/15 text-category-interior",
  electrical: "bg-category-electrical/15 text-category-electrical",
  cleaning: "bg-category-cleaning/15 text-category-cleaning",
};

export function CategoryBadge({ category }: { category: Category }) {
  const t = useTranslations("tasks.categories");
  const Icon = categoryIcons[category];
  return (
    <Badge className={categoryClasses[category]}>
      <Icon />
      {t(category)}
    </Badge>
  );
}
