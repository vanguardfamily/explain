import { getDict } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { OG_SIZE, renderOgPoster } from "@/components/OgPoster";

export const alt =
  "ExamAssist: подготовка к TOEFL, Duolingo, CSCA, SHL — Астана, Алматы, Шымкент, Ташкент, Бишкек, Москва";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const current = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const t = getDict(current);

  return renderOgPoster({
    label: SITE.cities.join(" · "),
    title: `${t.home.heroPrimary} ${t.home.heroAccent} ${t.home.heroTail}`,
    subtitle: t.home.ogSub,
    badges: t.home.ogStats.map((s) => ({ text: s })),
  });
}
