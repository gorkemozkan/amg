"use client";

import { Bot, CircleUser, LogIn, LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { useAccount } from "@/data/account/account";
import { supabase } from "@/lib/supabase/browser";
import { AgentsDialog } from "./agents-dialog";
import { SignInDialog } from "./sign-in-dialog";

export function AccountMenu() {
  const t = useTranslations();
  const { account } = useAccount();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isManagingAgents, setIsManagingAgents] = useState(false);

  if (!account) {
    return (
      <>
        <SidebarMenuButton
          tooltip={t("account.signIn")}
          onClick={() => setIsSigningIn(true)}
        >
          <LogIn />
          <span>{t("account.signIn")}</span>
        </SidebarMenuButton>
        {isSigningIn && <SignInDialog onClose={() => setIsSigningIn(false)} />}
      </>
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton tooltip={account.email}>
            <CircleUser />
            <span className="truncate">{account.email}</span>
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start" className="w-auto">
          <DropdownMenuItem onSelect={() => setIsManagingAgents(true)}>
            <Bot />
            {t("agents.title")}
          </DropdownMenuItem>
          <DropdownMenuItem
            // Only this device; other devices and agents stay signed in.
            onSelect={() => void supabase?.auth.signOut({ scope: "local" })}
          >
            <LogOut />
            {t("account.signOut")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {isManagingAgents && (
        <AgentsDialog onClose={() => setIsManagingAgents(false)} />
      )}
    </>
  );
}
