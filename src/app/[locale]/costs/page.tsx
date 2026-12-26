import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Page } from "@/components/layout/page";
import { CostReport } from "@/features/costs/cost-report";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("costs") };
}

export default function CostsPage() {
  const t = useTranslations();
  return (
    <Page title={t("nav.costs")}>
      <CostReport />
    </Page>
  );
}
