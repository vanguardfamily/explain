import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict, notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return notFoundMetadata(DEFAULT_LOCALE);
  return { title: { absolute: getDict(locale).title } };
}

/* Единственная страница: только надпись «Ваша бронь внесена». */
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  return (
    <section className="home-page flex min-h-[100svh] items-center">
      <div className="container-x">
        <h1 className="text-[clamp(2.5rem,7vw,6rem)] leading-[1.02]">
          {t.h1}
        </h1>
      </div>
    </section>
  );
}
