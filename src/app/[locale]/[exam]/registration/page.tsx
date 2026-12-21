import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contacts } from "@/components/Contacts";
import { ExamLogo } from "@/components/ExamLogo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PAGES, REGISTRATION } from "@/content/guide";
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
  return { title: { absolute: page ? `Регистрация на ${page.title} — ExamAssist` : "ExamAssist" } };
}

export default async function RegistrationPage({ params }: Props) {
  const { locale, exam } = await params;
  const page = PAGES.find((p) => p.slug === exam);
  if (!isLocale(locale) || !page) notFound();
  const regs = REGISTRATION[page.slug] ?? [];

  return (
    <>
      <SiteHeader />

      <section className="border-b-2 border-ink">
        <div className="container-x py-[clamp(2rem,5vw,3.75rem)]">
          <Link href={`/${page.slug}`} className="flex w-fit text-sm font-semibold text-accent hover:underline">
            ← Гид по {page.title}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {page.logos.map((l) => (
              <ExamLogo key={l.alt} logo={l} size="lg" />
            ))}
          </div>
          <h1 className="mt-5 text-[clamp(2rem,4.5vw,3.25rem)]">
            Как зарегистрироваться и <span className="marker">купить экзамен</span>
          </h1>
          <p className="mt-3 max-w-xl text-ink-soft">
            Пошаговый чеклист — от создания аккаунта до подтверждения записи. Регистрируйтесь только на официальном сайте.
          </p>
          {regs.length > 1 ? (
            <div className="mt-6 flex gap-2">
              {regs.map((r) => (
                <a key={r.examId} href={`#reg-${r.examId}`} className="chip !py-1.5 !text-sm">
                  {r.name} ↓
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {regs.map((r, idx) => (
        <section
          key={r.examId}
          id={`reg-${r.examId}`}
          className={"section-y scroll-mt-20 border-b-2 border-ink " + (idx % 2 === 1 ? "tint-gray" : "")}
        >
          <div className="container-x grid gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <h2 className="text-[clamp(1.6rem,3vw,2.25rem)]">{r.name}</h2>
                <div className="card mt-5 p-5">
                  <p className="label text-accent">Подготовьте заранее</p>
                  <ul className="mt-3 grid gap-2">
                    {r.prepare.map((x) => (
                      <li key={x} className="flex items-start gap-2 text-sm">
                        <span className="text-accent" aria-hidden="true">✓</span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <a href={r.url} target="_blank" rel="noreferrer" className="btn btn-green mt-5 w-full">
                  Открыть {r.urlLabel} ↗
                </a>
                <div className="mt-5 rounded-3xl border-2 border-danger/30 bg-[#fff5f3] p-5">
                  <p className="label text-danger">Частые ошибки</p>
                  <ul className="mt-3 grid gap-2 text-sm text-[#7a1d14]">
                    {r.mistakes.map((m) => (
                      <li key={m} className="flex gap-2">
                        <span aria-hidden="true">✕</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            <ol className="relative grid gap-4 lg:col-span-8">
              {r.steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-4 sm:gap-5">
                  <div className="flex flex-col items-center">
                    <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sun text-lg">
                      {i + 1}
                    </span>
                    {i < r.steps.length - 1 ? <span className="mt-2 w-0.5 flex-1 bg-ink/20" aria-hidden="true" /> : null}
                  </div>
                  <div className="card mb-2 flex-1 p-5">
                    <h3 className="text-lg">{s.title}</h3>
                    <p className="mt-2 text-ink-soft">{s.text}</p>
                    {s.tip ? (
                      <p className="mt-3 rounded-2xl bg-accent-soft px-4 py-2.5 text-sm">💡 {s.tip}</p>
                    ) : null}
                  </div>
                </li>
              ))}
              <li className="flex gap-4 sm:gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-accent text-lg text-paper">
                  ✓
                </span>
                <div className="card flex-1 !bg-ink p-5 text-paper">
                  <p className="font-display text-paper">Готово! Вы записаны на экзамен.</p>
                  <p className="mt-1 text-sm text-paper/70">Сохраните письмо-подтверждение и чек об оплате.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
      ))}

      <Contacts heading="Не получается зарегистрироваться?" text="Напишите нам — подскажем, на каком шаге что нажать." />
      <SiteFooter />
    </>
  );
}
