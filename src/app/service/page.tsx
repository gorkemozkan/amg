import type { Metadata } from "next";
import { Page } from "@/components/layout/page";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";
import { ServiceTimeline } from "@/features/service/service-timeline";

export const metadata: Metadata = { title: "Servis geçmişi" };

export default function ServicePage() {
  return (
    <Page
      title="Servis geçmişi"
      action={<AddRecordButton kind="service" label="Servis ekle" />}
    >
      <ServiceTimeline />
    </Page>
  );
}
