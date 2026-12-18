import type { Metadata } from "next";
import { locale as localeParam } from "next/root-params";
import { CTAButton } from "@/components/CTA";
import { getDict } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";

async function currentLocale() {
  const raw = await localeParam();
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = getDict(await currentLocale());
  return {
    title: t.notFound.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function NotFound() {
  const t = getDict(await currentLocale());
  return (
    <section className="container-x section-y">
      <h1 className="text-[clamp(2.35rem,4.5vw,4rem)]">{t.notFound.h1}</h1>
      <p className="mt-4 text-ink-soft">{t.notFound.text}</p>
      <div className="mt-8">
        <CTAButton />
      </div>
    </section>
  );
}
