import { getDict } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { EXAMS, SITE, getExam } from "@/lib/site";
import { OG_SIZE, renderOgPoster } from "@/components/OgPoster";

export const alt =
  "ExamAssist: подготовка к экзамену с сопровождением специалиста";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function ExamOpengraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const current = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const t = getDict(current);
  const exam = getExam(slug);
  if (!exam) {
    // По ссылкам с сайта сюда не попадают: запасная карточка на случай мусорного slug.
    return renderOgPoster({
      label: "ExamAssist",
      title: "Подготовка к онлайн-экзаменам",
      subtitle: t.examsPage.metaDescription,
      badges: [{ text: SITE.cities.join(" · ") }],
    });
  }

  const copy = exam.copy[current];

  return renderOgPoster({
    label: "Подготовка",
    title: exam.name[current],
    subtitle: copy.tagline,
    badges: [
      { text: `${t.common.discount} ${exam.price.discount}`, accent: true },
      ...EXAMS.filter((e) => e.slug !== exam.slug).map((e) => ({
        text: e.name[current],
      })),
    ],
  });
}

