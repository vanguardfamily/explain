import type { Metadata } from "next";
import Link from "next/link";
import { locale as localeParam } from "next/root-params";
import { getDict } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale, localPath } from "@/lib/i18n";

async function currentLocale() {
  const raw = await localeParam();
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = getDict(await currentLocale());
  return {
    title: t.notFound.metaTitle,
    description: t.notFound.metaDescription,
    robots: { index: false, follow: false },
  };
}

export default async function NotFound() {
  const locale = await currentLocale();
  const t = getDict(locale);

  return (
    <section className="container-x section-y">
      <h1 className="text-[clamp(2.35rem,4.5vw,4rem)]">{t.notFound.h1}</h1>
      <p className="mt-4 text-ink-soft">{t.notFound.text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href={localPath(locale, "/")} className="btn btn-green">
            {t.notFound.home}
          </Link>
          <Link
            href={localPath(locale, "/exams")}
            className="text-sm font-bold underline-offset-4 hover:text-accent-strong hover:underline"
          >
            {t.notFound.catalog}
          </Link>
        </div>
    </section>
  );
}
