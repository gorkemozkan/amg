import { useTranslations } from "next-intl";
import { Page } from "@/components/layout/page";
import { Overview } from "@/features/overview/overview";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";

export default function OverviewPage() {
  const t = useTranslations();
  return (
    <Page
      title={t("nav.overview")}
      action={<AddRecordButton kind="service" label={t("service.add")} />}
    >
      <Overview />
    </Page>
  );
}
