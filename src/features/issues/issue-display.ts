import { CircleCheck, CircleDot, Eye, type LucideIcon } from "lucide-react";
import type { Issue } from "@/data/schema";

export const severityDotClasses: Record<Issue["severity"], string> = {
  high: "bg-status-critical",
  medium: "bg-status-issue",
  low: "bg-status-serviced",
};

export const severityLabelClasses: Record<Issue["severity"], string> = {
  high: "bg-status-critical/15 text-status-critical",
  medium: "bg-status-issue/15 text-status-issue",
  low: "bg-status-serviced/15 text-status-serviced",
};

type StatusDisplay = { icon: LucideIcon; text: string; fill: string };

export const statusDisplay: Record<Issue["status"], StatusDisplay> = {
  open: {
    icon: CircleDot,
    text: "text-status-serviced",
    fill: "bg-status-serviced",
  },
  monitoring: {
    icon: Eye,
    text: "text-status-issue",
    fill: "bg-status-issue",
  },
  resolved: {
    icon: CircleCheck,
    text: "text-status-monitoring",
    fill: "bg-status-monitoring",
  },
};
