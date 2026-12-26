import type { Task } from "@/data/schema";

export const taskCategoryLabels: Record<Task["category"], string> = {
  mechanical: "Mekanik",
  exterior: "Kaporta ve dış",
  interior: "İç mekân",
  electrical: "Elektrik",
  cleaning: "Temizlik",
};
