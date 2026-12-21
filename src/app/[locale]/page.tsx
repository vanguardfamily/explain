import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExamLogo } from "@/components/ExamLogo";
import { GiftBook } from "@/components/GiftBook";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACTS, PAGES, STATS } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: "ExamAssist — ваш гид после брони" },
};

interface Props {
  params: Promise<{ locale: string }>;
}


export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <SiteHeader />

      {/* HERO + THANKS + GIFT */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/50 blur-3xl"
        />
        <div className="container-x relative grid gap-10 py-[clamp(3rem,7vw,5.5rem)] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="chip chip-green !py-1.5 !text-sm">✅ Бронь подтверждена</p>
            <h1 className="mt-5 max-w-2xl text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.08]">
              Всё готово. Ваш путь к <span className="marker">сертификату</span> начинается.
            </h1>
            <p className="mt-5 max-w-xl text-ink-soft">
              Это ваш личный гид — изучите всё до дня экзамена. Мы рядом на каждом шаге подготовки.
            </p>
            <a href="#choose" className="btn btn-green mt-7">
              Выбрать свой экзамен ↓
            </a>
          </div>

          {/* thanks + gift card */}
          <div className="lg:col-span-5">
            <Link
              href="/gift"
              className="card card-glow group relative flex items-center gap-4 overflow-hidden !bg-ink p-6 text-paper sm:p-7"
            >
              <div className="flex-1">
                <p className="font-display text-xl text-sun sm:text-2xl">Спасибо за доверие!</p>
                <p className="mt-2 text-sm text-paper/75">
                  Мы подготовили для вас подарок — авторскую книгу по улучшению английского произношения.
                </p>
                <span className="btn btn-sun mt-5 whitespace-nowrap !px-5 !py-2.5 !text-sm">🎁 Получить подарок →</span>
              </div>
              <div className="-my-6 -mr-10 hidden shrink-0 sm:block">
                <GiftBook small />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CHOOSE EXAM */}
      <section id="choose" className="section-y scroll-mt-20 border-b-2 border-ink tint-gray">
        <div className="container-x">
          <p className="label text-accent">Ваш путеводитель</p>
          <h2 className="mt-3 text-[clamp(1.85rem,3.5vw,3rem)]">Выберите свой экзамен</h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            Внутри — всё по полочкам: информация об экзамене, видео, чеклист, правила и подготовка.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PAGES.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  className={
                    "card card-glow group flex h-full min-h-[9.5rem] flex-col sm:min-h-[13rem] justify-between p-6 transition-transform hover:-translate-y-1 " +
                    (i === 0 ? "!bg-sun" : "")
                  }
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="flex flex-wrap gap-2">
                      {p.logos.map((l) => (
                        <ExamLogo key={l.alt} logo={l} size="sm" />
                      ))}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper transition-colors group-hover:bg-ink group-hover:text-paper"
                    >
                      →
                    </span>
                  </span>
                  <span>
                    <span className="font-display block text-[clamp(1.6rem,2.6vw,2.1rem)]">{p.title}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{p.subtitle}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* STATS + MAIN SITE */}
      <section className="section-y border-b-2 border-ink">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="card flex flex-col-reverse p-5">
                <dt className="mt-1 text-sm text-ink-soft">{s.label}</dt>
                <dd className="font-display text-[clamp(1.6rem,3vw,2.25rem)]">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-6 rounded-3xl border-2 border-ink bg-accent p-6 text-paper sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-xl text-paper sm:text-2xl">Хотите посмотреть отзывы и подробную информацию о нас?</p>
              <p className="mt-2 text-paper/80">Посетите наш основной сайт — там кейсы, отзывы клиентов и всё о команде.</p>
            </div>
            <a href={CONTACTS.website} target="_blank" rel="noreferrer" className="btn btn-sun shrink-0">
              🌐 {CONTACTS.websiteLabel} ↗
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
