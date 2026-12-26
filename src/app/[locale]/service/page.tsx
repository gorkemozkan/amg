import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Page } from "@/components/layout/page";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";
import { ServiceTimeline } from "@/features/service/service-timeline";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("service") };
}

export default function ServicePage() {
  const t = useTranslations();
  return (
    <Page
      title={t("nav.service")}
      action={<AddRecordButton kind="service" label={t("service.add")} />}
    >
      <ServiceTimeline />
    </Page>
  );
}
