import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "de", "nl", "es", "fr"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  de: "ltr",
  nl: "ltr",
  es: "ltr",
  fr: "ltr",
};
