import { useTranslations } from "next-intl";
import { Page } from "@/components/layout/page";
import { Explorer } from "@/features/explore/explorer";

/** Holds the 3D view so it stays in place while the panel changes. */
export default function ExploreLayout({
  children,
}: LayoutProps<"/[locale]/explore">) {
  const t = useTranslations("nav");
  return (
    <Page title={t("explore")} fullWidth>
      <div className="flex flex-col lg:h-[calc(100svh-3.5rem)] lg:flex-row">
        <Explorer />
        <div className="p-4 lg:w-96 lg:shrink-0 lg:overflow-y-auto lg:border-l xl:w-md">
          {children}
        </div>
      </div>
    </Page>
  );
}
