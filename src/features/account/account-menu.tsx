"use client";

import { CircleUser, LogIn, LogOut } from "lucide-react";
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
import { SignInDialog } from "./sign-in-dialog";

export function AccountMenu() {
  const t = useTranslations("account");
  const { account } = useAccount();
  const [isSigningIn, setIsSigningIn] = useState(false);

  if (!account) {
    return (
      <>
        <SidebarMenuButton onClick={() => setIsSigningIn(true)}>
          <LogIn />
          {t("signIn")}
        </SidebarMenuButton>
        {isSigningIn && <SignInDialog onClose={() => setIsSigningIn(false)} />}
      </>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton>
          <CircleUser />
          <span className="truncate">{account.email}</span>
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start">
        <DropdownMenuItem
          // Only this device; other devices and agents stay signed in.
          onSelect={() => void supabase?.auth.signOut({ scope: "local" })}
        >
          <LogOut />
          {t("signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
