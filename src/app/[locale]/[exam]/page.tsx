import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamGuide } from "@/components/ExamGuide";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PAGES } from "@/content/guide";
import { LOCALES, isLocale } from "@/lib/i18n";

interface Props { params: Promise<{ locale: string; exam: string }> }
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.flatMap((locale) => PAGES.map((p) => ({ locale, exam: p.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  return { title: { absolute: `${PAGES.find((p) => p.slug === exam)?.title ?? "Экзамен"}: гид ExamAssist` } };
}

export default async function ExamRoute({ params }: Props) {
  const { locale, exam } = await params;
  const page = PAGES.find((p) => p.slug === exam);
  if (!isLocale(locale) || !page) notFound();
  return (<><Header /><ExamGuide page={page} /><Footer /></>);
}
