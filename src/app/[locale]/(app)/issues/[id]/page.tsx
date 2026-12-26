import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Page } from "@/components/layout/page";
import { IssueView } from "@/features/issues/issue-view";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("issues") };
}

export default function IssuePage() {
  const t = useTranslations("nav");
  return (
    <Page title={t("issues")} backHref="/issues">
      {/* The records are in the browser, so the server cannot know the issue. */}
      <Suspense>
        <IssueView />
      </Suspense>
    </Page>
  );
}
