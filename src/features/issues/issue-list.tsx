"use client";

import { EmptyNote } from "@/components/empty-note";
import { useVehicleStore } from "@/data/vehicle-store";
import { IssueCard } from "./issue-card";

export function IssueList() {
  const issues = useVehicleStore((state) => state.issues);
  if (issues.length === 0) return <EmptyNote>Kayıtlı arıza yok.</EmptyNote>;

  return (
    <div className="space-y-4">
      {issues.map((issue) => (
        <IssueCard key={issue.id} issue={issue} />
      ))}
    </div>
  );
}
