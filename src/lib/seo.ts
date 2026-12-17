import type { Metadata } from "next";
import { alternateUrls, ogLocales, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

/**
 * Полный набор метаданных для страницы: открытые OG-теги (полный объект —
 * Next мёржит metadata shallowly, поэтому частичный openGraph на странице
 * затирает siteName/locale/type из layout), Twitter-карточка и alternates
 * (canonical + hreflang ru/kk + x-default).
 */
export function pageSeo(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Pick<Metadata, "openGraph" | "twitter" | "alternates"> {
  const urls = alternateUrls(path);
  return {
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: ogLocales[locale],
      title,
      description,
      url: urls[locale],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: urls[locale],
      languages: { ru: urls.ru, kk: urls.kk, "x-default": urls.ru },
    },
  };
}

/** Телефон для JSON-LD: явный SITE.phone, иначе номер из WhatsApp. */
export function contactPhone(): string | null {
  if (SITE.phone) return SITE.phone;
  if (SITE.whatsapp) return `+${SITE.whatsapp}`;
  return null;
}

/** Список соцсети/карточек из NEXT_PUBLIC_SAME_AS (через запятую), если задан. */
export function sameAsUrls(): string[] {
  const raw = process.env.NEXT_PUBLIC_SAME_AS;
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}
