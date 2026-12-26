import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

type PageProps = {
  title: string;
  /** Turns the title into a way back, for a page with its own heading. */
  backHref?: string;
  action?: ReactNode;
  /** Lets the content reach the edges instead of a centred column. */
  fullWidth?: boolean;
  children: ReactNode;
};

export function Page({
  title,
  backHref,
  action,
  fullWidth,
  children,
}: PageProps) {
  const t = useTranslations("nav");
  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur md:px-6 print:hidden">
        <SidebarTrigger aria-label={t("toggle")} className="-ml-1.5" />
        {backHref ? (
          <div className="flex-1">
            <Link
              href={backHref}
              className="flex w-fit items-center gap-1 text-muted-foreground text-sm hover:text-foreground"
            >
              <ChevronLeft className="size-4" />
              {title}
            </Link>
          </div>
        ) : (
          <h1 className="flex-1 font-medium">{title}</h1>
        )}
        {action}
      </header>
      {fullWidth ? (
        children
      ) : (
        <div className="mx-auto w-full max-w-7xl p-4 md:p-6">{children}</div>
      )}
    </>
  );
}
