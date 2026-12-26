import { defineRouting } from "next-intl/routing";

/**
 * Addresses carry no language, so links work for everyone. The proxy picks the
 * language from a cookie or the browser and serves the matching page.
 */
export const routing = defineRouting({
  locales: ["en", "tr"],
  defaultLocale: "en",
  localePrefix: "never",
});

export type Locale = (typeof routing.locales)[number];
