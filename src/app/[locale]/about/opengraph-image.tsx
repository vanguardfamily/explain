import { getDict } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { OG_SIZE, renderOgPoster } from "@/components/OgPoster";

export const alt =
  "ExamAssist: сервис подготовки и сопровождения онлайн-экзаменов";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function AboutOpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const current = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const t = getDict(current);

  return renderOgPoster({
    label: "ExamAssist",
    title: t.about.metaTitle,
    subtitle: t.about.metaDescription,
    badges: [{ text: "TOEFL" }, { text: "Duolingo" }, { text: "CSCA" }, { text: "SHL" }],
  });
}
