import type { Metadata } from "next";
import { Page } from "@/components/layout/page";
import { PrintButton } from "@/features/service-brief/print-button";
import { ServiceBrief } from "@/features/service-brief/service-brief";

export const metadata: Metadata = { title: "Servise göster" };

export default function ServiceBriefPage() {
  return (
    <Page title="Servise göster" action={<PrintButton />}>
      <ServiceBrief />
    </Page>
  );
}
