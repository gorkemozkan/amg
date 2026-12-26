import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Page } from "@/components/layout/page";
import { PrintButton } from "@/features/service-brief/print-button";
import { ServiceBrief } from "@/features/service-brief/service-brief";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("brief");
  return { title: t("title") };
}

export default function ServiceBriefPage() {
  const t = useTranslations();
  return (
    <Page title={t("brief.title")} action={<PrintButton />}>
      <ServiceBrief />
    </Page>
  );
}
