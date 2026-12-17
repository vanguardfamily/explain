import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";

interface CatchAllProps {
  params: Promise<{ locale: string; rest: string[] }>;
}

export async function generateMetadata({
  params,
}: CatchAllProps): Promise<Metadata> {
  const { locale } = await params;
  return notFoundMetadata(isLocale(locale) ? locale : DEFAULT_LOCALE);
}

export default async function CatchAllPage({ params }: CatchAllProps) {
  await params;
  notFound();
}
