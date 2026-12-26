import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { SidebarMenuButton, useSidebar } from "@/components/ui/sidebar";
import { usePathname } from "@/i18n/navigation";

type NavLinkProps = { href: string; label: string; icon: LucideIcon };

/** Highlighted on its own page and the pages below it. */
export function NavLink(props: NavLinkProps) {
  return (
    // The address of a single record is only known in the browser.
    <Suspense fallback={<NavButton {...props} isActive={false} />}>
      <CurrentNavLink {...props} />
    </Suspense>
  );
}

function CurrentNavLink(props: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    props.href === "/" ? pathname === "/" : pathname.startsWith(props.href);
  return <NavButton {...props} isActive={isActive} />;
}

function NavButton({
  href,
  label,
  icon: Icon,
  isActive,
}: NavLinkProps & { isActive: boolean }) {
  const { setOpenMobile } = useSidebar();
  return (
    <SidebarMenuButton asChild isActive={isActive} tooltip={label}>
      <Link href={href} onClick={() => setOpenMobile(false)}>
        <Icon />
        <span>{label}</span>
      </Link>
    </SidebarMenuButton>
  );
}
