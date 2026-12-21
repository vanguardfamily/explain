import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contacts } from "@/components/Contacts";
import { ExamBody } from "@/components/ExamBody";
import { ExamLogo } from "@/components/ExamLogo";
import { QuickTools } from "@/components/QuickTools";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader, type NavItem } from "@/components/SiteHeader";
import { SpeakingGuide } from "@/components/SpeakingGuide";
import { PAGES } from "@/content/guide";
import { LOCALES, isLocale } from "@/lib/i18n";

interface Props {
  params: Promise<{ locale: string; exam: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => PAGES.map((p) => ({ locale, exam: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  const page = PAGES.find((p) => p.slug === exam);
  return { title: { absolute: page ? `${page.title} — гид ExamAssist` : "ExamAssist" } };
}

export default async function ExamPage({ params }: Props) {
  const { locale, exam } = await params;
  const page = PAGES.find((p) => p.slug === exam);
  if (!isLocale(locale) || !page) notFound();

  const nav: NavItem[] = [
    { id: "exam", label: "Экзамен" },
    { id: "materials", label: "Подготовка" },
    { id: "checklist", label: "Перед экзаменом" },
    ...(page.speaking ? [{ id: "speaking", label: "Speaking & Writing" }] : []),
    { id: "after", label: "До и после" },
    { id: "contact", label: "Контакты" },
  ];
  const others = PAGES.filter((p) => p.slug !== page.slug);

  return (
    <>
      <SiteHeader nav={nav} />

      <section className="border-b-2 border-ink">
        <div className="container-x py-[clamp(2rem,5vw,3.75rem)]">
          <Link href="/" className="flex w-fit text-sm font-semibold text-accent hover:underline">
            ← Все экзамены
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {page.logos.map((l) => (
              <ExamLogo key={l.alt} logo={l} size="lg" />
            ))}
          </div>
          <h1 className="mt-5 text-[clamp(2rem,4.5vw,3.25rem)]">
            Гид по <span className="marker">{page.title}</span>
          </h1>
          <p className="mt-3 max-w-xl text-ink-soft">
            Всё по полочкам: об экзамене, официальная подготовка, чеклист перед тестом
            {page.speaking ? ", Speaking и Writing" : ""} — и что будет после.
          </p>
          <div className="mt-8">
            <QuickTools slug={page.slug} />
          </div>
        </div>
      </section>

      <ExamBody
        examIds={page.exams}
        speaking={page.speaking ? <SpeakingGuide variant={page.speaking} /> : undefined}
      />

      <Contacts />

      <section className="border-t-2 border-ink">
        <div className="container-x flex flex-wrap items-center gap-3 py-8">
          <span className="label text-ink-soft">Другие экзамены:</span>
          {others.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="chip !py-1.5 !text-sm">
              {p.title}
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
