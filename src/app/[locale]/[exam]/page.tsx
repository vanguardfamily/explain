import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Contacts } from "@/components/Contacts";
import { ExamGuide } from "@/components/ExamGuide";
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
    { id: "checklist", label: "Чеклист" },
    { id: "prep", label: "До и после" },
    ...(page.speaking ? [{ id: "speaking", label: "Speaking & Writing" }] : []),
    { id: "contact", label: "Контакты" },
  ];
  const others = PAGES.filter((p) => p.slug !== page.slug);

  return (
    <>
      <SiteHeader nav={nav} />

      <section className="border-b-2 border-ink">
        <div className="container-x py-[clamp(2.5rem,6vw,4.5rem)]">
          <Link href="/" className="flex w-fit text-sm font-semibold text-accent hover:underline">
            ← Все экзамены
          </Link>
          <p className="chip chip-green mt-6 !py-1.5 !text-sm">✅ Бронь подтверждена</p>
          <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.75rem)]">
            Гид по <span className="marker">{page.title}</span>
          </h1>
          <p className="mt-4 max-w-xl text-ink-soft">
            Всё по полочкам: информация об экзамене, чеклист и правила, что будет до и после
            {page.speaking ? ", а также полное руководство по Speaking и Writing" : ""}.
          </p>
        </div>
      </section>

      <ExamGuide examIds={page.exams} />
      <BeforeAfter examIds={page.exams} />
      {page.speaking ? <SpeakingGuide variant={page.speaking} step="04" /> : null}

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
