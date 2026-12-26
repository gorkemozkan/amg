import { useTranslations } from "next-intl";
import { Page } from "@/components/layout/page";
import { Explorer } from "@/features/explore/explorer";

/** Holds the 3D view so it stays in place while the content below changes. */
export default function ExploreLayout({
  children,
}: LayoutProps<"/[locale]/explore">) {
  const t = useTranslations("nav");
  return (
    <Page title={t("explore")} fullWidth>
      <Explorer />
      <div className="mx-auto w-full max-w-7xl p-4 md:p-6">{children}</div>
    </Page>
  );
}
