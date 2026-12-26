"use client";

import {
  Box,
  CarFront,
  Gauge,
  History,
  ListChecks,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useVehicleStore } from "@/data/vehicle-store";
import { AccountMenu } from "@/features/account/account-menu";
import { BackupMenu } from "@/features/backup/backup-menu";
import { usePathname } from "@/i18n/navigation";
import { supabase } from "@/lib/supabase/browser";
import { LanguageMenu } from "./language-menu";

export function AppSidebar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { vehicle, issues, tasks } = useVehicleStore();

  const groups = [
    {
      label: t("vehicle"),
      links: [
        { href: "/", label: t("overview"), icon: Gauge },
        { href: "/explore", label: t("explore"), icon: Box },
      ],
    },
    {
      label: t("records"),
      links: [
        { href: "/service", label: t("service"), icon: History },
        {
          href: "/issues",
          label: t("issues"),
          icon: TriangleAlert,
          count: issues.filter((issue) => issue.status !== "resolved").length,
        },
        {
          href: "/tasks",
          label: t("tasks"),
          icon: ListChecks,
          count: tasks.filter((task) => !task.done).length,
        },
        { href: "/costs", label: t("costs"), icon: Wallet },
      ],
    },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Sidebar>
      <SidebarHeader className="h-14 flex-row items-center gap-3 border-b px-4">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <CarFront className="size-4" />
        </span>
        <div className="leading-tight">
          <p className="font-medium text-sm">{vehicle.name}</p>
          <p className="font-mono text-muted-foreground text-xs">
            {vehicle.plate}
          </p>
        </div>
      </SidebarHeader>
      <SidebarContent className="pt-2">
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarMenu>
              {group.links.map(({ href, label, icon: Icon, count }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton asChild isActive={isActive(href)}>
                    <Link href={href} onClick={() => setOpenMobile(false)}>
                      <Icon />
                      {label}
                    </Link>
                  </SidebarMenuButton>
                  {count !== undefined && (
                    <SidebarMenuBadge className="text-muted-foreground">
                      {count}
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        {supabase && <AccountMenu />}
        <LanguageMenu />
        <BackupMenu />
      </SidebarFooter>
    </Sidebar>
  );
}
