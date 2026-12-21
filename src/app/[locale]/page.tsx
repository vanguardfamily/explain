import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { ExamLogo } from "@/components/ExamLogo";
import { FlipBook } from "@/components/FlipBook";
import { Footer } from "@/components/Footer";
import { GiftBook } from "@/components/GiftBook";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { BOOKS, CONTACTS, PAGES, REFERRAL, STATS } from "@/content/guide";
import { isLocale } from "@/lib/i18n";
import { waLink } from "@/lib/wa";

export const metadata: Metadata = { title: { absolute: "Ваш гид по экзамену, ExamAssist" } };

const PATH = [
  ["calendar", "После брони", "Выберите дату вместе с техническим специалистом и запишитесь на экзамен"],
  ["apps", "Экзамен назначен", "Скачайте приложения и подтвердите личность"],
  ["play", "До экзамена", "Смотрите видео, разбирайте задания, приходите на пробный прогон"],
  ["list", "Накануне", "Проверьте технику и комнату по чеклисту"],
  ["cert", "После", "Получите результат и отправьте его в вуз"],
];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  if (!isLocale((await params).locale)) notFound();
  return (
    <>
      <Header />
      <section className="forest">
        <div className="wrap grid gap-10 pb-16 pt-8 sm:pt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pb-24">
          <div className="lg:pt-6">
            <p className="flex items-center gap-2 font-bold text-sun"><Icon name="check" size={24} /> Бронь подтверждена</p>
            <h1 className="mt-4 text-[clamp(1.75rem,3.4vw,2.6rem)]">Спасибо за доверие! Начнём с вашего экзамена</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-paper/85">Выберите тест. Внутри запись, приложения, видео, правила и чеклист.</p>
            <a href="#gift" className="mt-9 flex w-fit items-center gap-6 rounded-2xl bg-accent-press py-5 pl-6 pr-7 transition-colors hover:bg-ink/40">
              <FlipBook />
              <span><b className="block text-lg leading-snug text-sun">Получите подарок</b><span className="mt-1 block leading-snug">Книга по произношению</span></span>
            </a>
          </div>
          <ul className="grid gap-3">
            {PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="ticket [--stub:4.75rem]">
                  <span className="flex min-w-0 flex-col justify-center gap-1.5 py-5 pl-5 pr-4 sm:pl-7">
                    <span className="flex flex-wrap items-center gap-x-4">
                      {p.logos.map((l) => (<ExamLogo key={l.alt} logo={l} />))}
                    </span>
                    <span className="leading-snug text-ink-soft">{p.subtitle}</span>
                  </span>
                  <span className="ticket-stub flex items-center justify-center"><Icon name="arrow" size={24} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="text-[clamp(1.5rem,2.8vw,2.2rem)]">Ваш путь к сертификату</h2>
          <ol className="mt-10 grid md:grid-cols-5">
            {PATH.map(([a, t, d], i) => (
              <li key={t} className="group relative border-l-[3px] border-accent pb-8 pl-6 last:pb-0 md:border-l-0 md:border-t-[3px] md:pb-0 md:pl-0 md:pr-6 md:pt-7">
                <span className={"absolute -left-[11px] top-0 h-[19px] w-[19px] rounded-full border-[3px] border-accent md:-top-[11px] md:left-0 " + (i === 0 ? "bg-sun" : "bg-paper")} aria-hidden="true" />
                <Art name={a} size={60} className="mb-4" />
                <h3 className="text-base leading-tight">{t}</h3>
                <p className="mt-2 leading-snug text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="gift" className="scroll-mt-4 overflow-hidden bg-sun">
        <div className="wrap grid items-center gap-6 py-14 md:grid-cols-[1.1fr_1fr] sm:py-16">
          <div>
            <h2 className="text-[clamp(1.6rem,3.2vw,2.6rem)]">Подарок от нас: говорите понятнее за 3 дня</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed">Авторская книга об английском произношении. Четыре страницы без воды: метод, звуки, ритм и план на 3 дня.</p>
            <p className="mt-7 font-bold">Скачать PDF</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {BOOKS.map((b) => (<a key={b.lang} href={b.pdf} download className="btn btn-forest"><Icon name="down" /> {b.label}</a>))}
              <Link href="/gift" className="btn btn-line">Что внутри</Link>
            </div>
          </div>
          <div className="flex justify-center"><GiftBook /></div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.5rem,2.8vw,2.2rem)]">Приведите друга и получите {REFERRAL.amount}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">Платим за каждого клиента, который пришёл по вашей рекомендации. Сколько друзей, столько и выплат.</p>
            <a href={waLink(REFERRAL.whatsappMessage)} target="_blank" rel="noreferrer" className="btn btn-forest mt-7">Стать партнёром</a>
          </div>
          <div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="leading-snug text-ink-soft">{s.label}</dt>
                  <dd className="display text-[clamp(1.6rem,3vw,2.2rem)] text-accent">{s.value}</dd>
                </div>
              ))}
            </dl>
            <a href={CONTACTS.website} target="_blank" rel="noreferrer" className="mt-8 flex items-center justify-between gap-4 border-y border-line py-5 text-lg font-bold leading-snug hover:text-accent">
              Отзывы и подробно о нас на {CONTACTS.websiteLabel} <Icon name="out" size={24} />
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
