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
import { usePathname } from "next/navigation";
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
import { BackupMenu } from "@/features/backup/backup-menu";

export function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { vehicle, issues, tasks } = useVehicleStore();

  const groups = [
    {
      label: "Araç",
      links: [
        { href: "/", label: "Genel bakış", icon: Gauge },
        { href: "/explore", label: "Parça kılavuzu", icon: Box },
      ],
    },
    {
      label: "Kayıtlar",
      links: [
        { href: "/service", label: "Servis geçmişi", icon: History },
        {
          href: "/issues",
          label: "Arızalar",
          icon: TriangleAlert,
          count: issues.filter((issue) => issue.status !== "resolved").length,
        },
        {
          href: "/tasks",
          label: "Yapılacaklar",
          icon: ListChecks,
          count: tasks.filter((task) => !task.done).length,
        },
        { href: "/costs", label: "Masraflar", icon: Wallet },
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
        <BackupMenu />
      </SidebarFooter>
    </Sidebar>
  );
}
