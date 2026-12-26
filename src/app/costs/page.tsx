import type { Metadata } from "next";
import { Page } from "@/components/layout/page";
import { CostReport } from "@/features/costs/cost-report";

export const metadata: Metadata = { title: "Masraflar" };

export default function CostsPage() {
  return (
    <Page title="Masraflar">
      <CostReport />
    </Page>
  );
}
