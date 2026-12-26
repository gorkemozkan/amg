import type { ReactNode } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppSidebarProvider } from "@/components/layout/app-sidebar-provider";
import { SidebarInset } from "@/components/ui/sidebar";
import { RecordsConnection } from "@/data/records-connection";
import { RecordForms } from "@/features/record-forms/record-forms";

/** The owner's screens. Shared links stay outside and load no records. */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppSidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0">{children}</SidebarInset>
      </AppSidebarProvider>
      <RecordsConnection />
      <RecordForms />
    </>
  );
}
