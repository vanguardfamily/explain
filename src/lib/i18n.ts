export const LOCALES = ["ru", "kk", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const localeNames: Record<Locale, string> = {
  ru: "Русский",
  kk: "Қазақша",
  en: "English",
};

export const ogLocales: Record<Locale, string> = {
  ru: "ru_RU",
  kk: "kk_KZ",
  en: "en_US",
};

/** Public path for a locale: ru lives at the root, others are prefixed (/kk, /en). */
export function localPath(locale: Locale, path: string): string {
  if (locale === "ru") return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Absolute URL for the hreflang alternates of a public path. */
export function alternateUrls(path: string): Record<Locale, string> {
  return {
    ru: path === "/" ? "/" : path,
    kk: localPath("kk", path),
    en: localPath("en", path),
  };
}
