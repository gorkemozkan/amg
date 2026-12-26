"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { type Locale, routing } from "@/i18n/routing";

const languageNames: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
};

const ONE_YEAR = 365 * 24 * 60 * 60;

/** The cookie is the one the proxy reads; a reload fetches the other pages. */
function switchTo(locale: string) {
  // biome-ignore lint/suspicious/noDocumentCookie: The Cookie Store API is not in every browser yet.
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  window.location.reload();
}

export function LanguageMenu() {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton aria-label={t("language")} tooltip={t("language")}>
          <Languages />
          <span>{languageNames[locale]}</span>
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-auto">
        <DropdownMenuRadioGroup value={locale} onValueChange={switchTo}>
          {routing.locales.map((option) => (
            <DropdownMenuRadioItem key={option} value={option} lang={option}>
              {languageNames[option]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
