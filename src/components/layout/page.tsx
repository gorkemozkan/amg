import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

type PageProps = {
  title: string;
  action?: ReactNode;
  /** Lets the content reach the edges instead of a centred column. */
  fullWidth?: boolean;
  children: ReactNode;
};

export function Page({ title, action, fullWidth, children }: PageProps) {
  const t = useTranslations("nav");
  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur md:px-6 print:hidden">
        <SidebarTrigger aria-label={t("toggle")} className="-ml-1.5" />
        <h1 className="flex-1 font-medium">{title}</h1>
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
