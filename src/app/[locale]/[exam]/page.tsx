import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamGuide } from "@/components/ExamGuide";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PAGES, PRICES_CHECKED, SUPPORT } from "@/content/guide";
import { examViews, tr } from "@/content/localize";
import { getT } from "@/i18n/ui";
import { LOCALES, isLocale } from "@/lib/i18n";

interface Props { params: Promise<{ locale: string; exam: string }> }
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.flatMap((locale) => PAGES.map((p) => ({ locale, exam: p.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam, locale } = await params;
  return { title: { absolute: `${PAGES.find((p) => p.slug === exam)?.title ?? "ExamAssist"}: ${getT(locale)("гид ExamAssist")}` } };
}

export default async function ExamRoute({ params }: Props) {
  const { locale, exam } = await params;
  const page = PAGES.find((p) => p.slug === exam);
  if (!isLocale(locale) || !page) notFound();
  return (<><Header locale={locale} path={`/${page.slug}`} /><ExamGuide page={page} list={examViews(locale, page.exams)} support={tr(locale, SUPPORT)} checked={tr(locale, PRICES_CHECKED)} locale={locale} /><Footer locale={locale} /></>);
}
