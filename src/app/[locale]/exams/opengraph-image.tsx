import { getDict } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { OG_SIZE, renderOgPoster } from "@/components/OgPoster";

export const alt =
  "ExamAssist: каталог экзаменов — TOEFL, Duolingo, CSCA, SHL";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function ExamsOpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const current = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const t = getDict(current);

  return renderOgPoster({
    label: SITE.cities.join(" · "),
    title: t.examsPage.metaTitle,
    subtitle: t.examsPage.metaDescription,
    badges: [{ text: "TOEFL" }, { text: "Duolingo" }, { text: "CSCA" }, { text: "SHL" }],
  });
}
