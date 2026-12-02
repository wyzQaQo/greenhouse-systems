import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "zh", "de", "fr", "es", "ru", "ar", "ja", "ko"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr", zh: "ltr", de: "ltr", fr: "ltr", es: "ltr",
  ru: "ltr", ar: "rtl", ja: "ltr", ko: "ltr",
};
