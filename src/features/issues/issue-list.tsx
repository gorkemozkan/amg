"use client";

import { CircleCheck, CircleDot, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { Input } from "@/components/ui/input";
import { findPart } from "@/data/parts";
import type { Issue } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { useText } from "@/i18n/text";
import { toSearchable } from "@/lib/searchable";
import { cn } from "@/lib/utils";
import { IssueListItem } from "./issue-list-item";

export function IssueList() {
  const t = useTranslations("issues");
  const text = useText();
  const issues = useVehicleStore((state) => state.issues);
  const [showsResolved, setShowsResolved] = useState(false);
  const [query, setQuery] = useState("");

  const matches = issues.filter(({ title, symptom, partIds }) => {
    const partNames = partIds.map((id) => text(findPart(id).name));
    return toSearchable([title, symptom, ...partNames].join(" ")).includes(
      toSearchable(query.trim()),
    );
  });
  const isResolved = (issue: Issue) => issue.status === "resolved";
  const resolved = matches.filter(isResolved);
  const open = matches.filter((issue) => !isResolved(issue));
  const visible = showsResolved ? resolved : open;
  const emptyNote = query
    ? "noMatches"
    : showsResolved
      ? "noneResolved"
      : "noneOpen";

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div className="relative">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={t("search")}
          placeholder={t("search")}
          className="h-9 pl-9"
        />
      </div>
      <div className="overflow-hidden rounded-xl border">
        <div className="flex gap-1 border-b bg-card px-3 py-2">
          <Tab
            isActive={!showsResolved}
            onClick={() => setShowsResolved(false)}
            icon={<CircleDot />}
            label={t("statuses.open")}
            count={open.length}
          />
          <Tab
            isActive={showsResolved}
            onClick={() => setShowsResolved(true)}
            icon={<CircleCheck />}
            label={t("statuses.resolved")}
            count={resolved.length}
          />
        </div>
        {visible.length > 0 ? (
          <ul className="divide-y">
            {visible.map((issue) => (
              <IssueListItem key={issue.id} issue={issue} />
            ))}
          </ul>
        ) : (
          <p className="px-4 py-12 text-center text-muted-foreground text-sm">
            {t(emptyNote)}
          </p>
        )}
      </div>
    </div>
  );
}

type TabProps = {
  isActive: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
  count: number;
};

function Tab({ isActive, onClick, icon, label, count }: TabProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 rounded-md px-2 py-1 text-sm transition-colors hover:text-foreground [&_svg]:size-4",
        isActive ? "font-medium" : "text-muted-foreground",
      )}
    >
      {icon}
      {label}
      <span className="rounded-full bg-muted px-1.5 text-xs tabular-nums">
        {count}
      </span>
    </button>
  );
}
