"use client";

import { Pencil } from "lucide-react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { EmptyNote } from "@/components/empty-note";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/data/account/account";
import { getIssueTimeline } from "@/data/issue-timeline";
import { useIsStorageLoaded, useVehicleStore } from "@/data/vehicle-store";
import { openRecordForm } from "@/features/record-forms/record-form-store";
import { IssueStatusBadge, SeverityBadge } from "./issue-badges";
import { IssueComposer } from "./issue-composer";
import { IssueDetails } from "./issue-details";
import { IssueSidebar } from "./issue-sidebar";
import { MediaEditor } from "./media-editor";

/** One issue on its own page, found by the id in the address. */
export function IssueView() {
  const t = useTranslations();
  const { id } = useParams<{ id: string }>();
  const { account } = useAccount();
  const { issues, serviceRecords } = useVehicleStore();
  const isLoaded = useIsStorageLoaded();
  const issue = issues.find((candidate) => candidate.id === id);

  if (!issue) {
    return isLoaded && <EmptyNote>{t("issues.notFound")}</EmptyNote>;
  }

  return (
    <article className="mx-auto max-w-5xl">
      <header className="mb-6 border-b pb-5">
        <div className="flex items-start gap-4">
          <h1 className="flex-1 text-balance font-semibold text-2xl tracking-tight">
            {issue.title}
          </h1>
          <Button
            variant="outline"
            size="sm"
            onClick={() => openRecordForm({ kind: "issue", record: issue })}
          >
            <Pencil />
            {t("common.edit")}
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <IssueStatusBadge status={issue.status} />
          <SeverityBadge severity={issue.severity} />
        </div>
      </header>
      <IssueDetails
        issue={issue}
        timeline={getIssueTimeline(issue, serviceRecords)}
        media={account && <MediaEditor issue={issue} />}
        sidebar={<IssueSidebar issue={issue} />}
        composer={<IssueComposer key={issue.id} issue={issue} />}
      />
    </article>
  );
}
