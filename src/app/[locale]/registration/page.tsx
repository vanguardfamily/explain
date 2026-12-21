import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExamLogo } from "@/components/ExamLogo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PAGES } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "Помощь с регистрацией — ExamAssist" } };

export default async function RegistrationHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <SiteHeader />
      <section className="section-y border-b-2 border-ink">
        <div className="container-x">
          <Link href="/" className="flex w-fit text-sm font-semibold text-accent hover:underline">
            ← На главную
          </Link>
          <h1 className="mt-6 text-[clamp(2rem,4.5vw,3.25rem)]">
            Помощь с <span className="marker">регистрацией</span>
          </h1>
          <p className="mt-3 max-w-xl text-ink-soft">Выберите экзамен — откроется пошаговый чеклист: как зарегистрироваться и купить тест.</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}/registration`} className="card card-glow flex h-full flex-col gap-6 p-6">
                  <span className="flex flex-wrap gap-2">
                    {p.logos.map((l) => (
                      <ExamLogo key={l.alt} logo={l} size="sm" />
                    ))}
                  </span>
                  <span className="mt-auto flex items-center justify-between">
                    <span className="font-display text-xl">{p.title}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
