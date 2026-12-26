import { ClipboardList } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { Button } from "@/components/ui/button";
import { IssueList } from "@/features/issues/issue-list";
import { AddRecordButton } from "@/features/record-forms/record-form-buttons";

export const metadata: Metadata = { title: "Arızalar" };

export default function IssuesPage() {
  return (
    <Page
      title="Arızalar"
      action={
        <>
          <Button asChild variant="outline" size="sm">
            <Link href="/issues/brief">
              <ClipboardList />
              Servise göster
            </Link>
          </Button>
          <AddRecordButton kind="issue" label="Arıza ekle" />
        </>
      }
    >
      <IssueList />
    </Page>
  );
}
