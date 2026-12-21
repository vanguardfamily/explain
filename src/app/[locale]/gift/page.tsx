import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { GiftBook } from "@/components/GiftBook";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { BOOKS, GIFT, REFERRAL } from "@/content/guide";
import { isLocale } from "@/lib/i18n";
import { waLink } from "@/lib/wa";

export const metadata: Metadata = { title: { absolute: "Подарок: книга о произношении, ExamAssist" } };

const CLEAR = [
  ["C", "Chunk", "Говорите мыслями по 3–6 слов, пауза между ними"],
  ["L", "Lean", "Одно слово в каждой мысли звучит дольше и выше"],
  ["E", "End", "Договаривайте последний звук каждого слова"],
  ["A", "Aim", "Тренируйте только те звуки, которые путаете"],
  ["R", "Replay", "Запишите, послушайте, исправьте одно, повторите"],
];

export default async function Gift({ params }: { params: Promise<{ locale: string }> }) {
  if (!isLocale((await params).locale)) notFound();
  return (
    <>
      <Header />
      <section className="overflow-hidden bg-sun">
        <div className="wrap grid items-center gap-8 pb-14 pt-4 md:grid-cols-[1.1fr_1fr]">
          <div>
            <Link href="/" className="flex min-h-11 w-fit items-center gap-2 font-semibold hover:underline"><Icon name="back" /> На главную</Link>
            <p className="mt-6 font-bold">Подарок от нас</p>
            <h1 className="mt-2 text-[clamp(2.1rem,5vw,3.6rem)]">{GIFT.title} {GIFT.titleLine2}</h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed">Авторская книга о том, как быстро сделать английскую речь понятной. Объяснения на русском или казахском, примеры на английском. Подходит для Speaking на TOEFL и Duolingo.</p>
            <p className="mt-7 font-bold">Скачать PDF</p>
            <div className="mt-3 flex flex-wrap gap-3">{BOOKS.map((b) => (<a key={b.lang} href={b.pdf} download className="btn btn-forest"><Icon name="down" /> {b.label}</a>))}</div>
            <ul className="mt-8 grid gap-2.5">{GIFT.inside.map((x) => (<li key={x} className="flex gap-3 leading-snug"><Icon name="check" className="mt-0.5" />{x}</li>))}</ul>
          </div>
          <div className="flex justify-center"><GiftBook /></div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="text-[clamp(1.5rem,2.8vw,2.2rem)]">Метод CLEAR</h2>
          <ol className="mt-8 border-t border-line">
            {CLEAR.map(([l, t, d]) => (<li key={l} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-b border-line py-5 md:grid-cols-[5rem_12rem_1fr]"><span className="display text-4xl text-accent">{l}</span><b className="text-xl">{t}</b><span className="col-start-2 text-lg text-ink-soft md:col-start-3">{d}</span></li>))}
          </ol>
        </div>
      </section>
      <section className="bg-paper-deep py-16 sm:py-20">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-[clamp(1.5rem,2.8vw,2.2rem)]">Хотите ещё больше?</h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed">Предлагаем сотрудничество: <b>{REFERRAL.amount}</b> за каждого клиента, которого вы приведёте.</p>
          </div>
          <a href={waLink(REFERRAL.whatsappMessage)} target="_blank" rel="noreferrer" className="btn btn-forest shrink-0">Стать партнёром</a>
        </div>
      </section>
      <Footer title="Мы на связи" />
    </>
  );
}
