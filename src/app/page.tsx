import { Page } from "@/components/layout/page";
import { Overview } from "@/features/overview/overview";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";

export default function OverviewPage() {
  return (
    <Page
      title="Genel bakış"
      action={<AddRecordButton kind="service" label="Servis ekle" />}
    >
      <Overview />
    </Page>
  );
}
