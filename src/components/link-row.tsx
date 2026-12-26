import Link from "next/link";
import type { ReactNode } from "react";

/** Full-width clickable list row, meant to sit inside a Panel. */
export function LinkRow({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="-mx-2 flex min-h-10 items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors hover:bg-accent"
      >
        {children}
      </Link>
    </li>
  );
}
