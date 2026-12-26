"use client";

import { type ReactNode, useEffect, useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";

/** Opens the menu the way it was left, wide or as icons only. */
export function AppSidebarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  // The provider writes this cookie. Reading it on the server would make every
  // page wait for a request.
  useEffect(() => {
    if (document.cookie.includes("sidebar_state=false")) setIsOpen(false);
  }, []);

  return (
    <SidebarProvider open={isOpen} onOpenChange={setIsOpen}>
      {children}
    </SidebarProvider>
  );
}
