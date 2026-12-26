import { ClipboardList } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Page } from "@/components/layout/page";
import { Button } from "@/components/ui/button";
import { IssueList } from "@/features/issues/issue-list";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("issues") };
}

export default function IssuesPage() {
  const t = useTranslations();
  return (
    <Page
      title={t("nav.issues")}
      action={
        <>
          <Button asChild variant="outline" size="sm">
            <Link href="/issues/brief">
              <ClipboardList />
              <span className="max-sm:sr-only">{t("brief.title")}</span>
            </Link>
          </Button>
          <AddRecordButton kind="issue" label={t("issues.add")} />
        </>
      }
    >
      <IssueList />
    </Page>
  );
}
