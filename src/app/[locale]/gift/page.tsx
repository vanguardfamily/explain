import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { GiftBook } from "@/components/GiftBook";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { BOOKS, GIFT, REFERRAL } from "@/content/guide";
import { tr } from "@/content/localize";
import { getT } from "@/i18n/ui";
import { isLocale, localPath } from "@/lib/i18n";
import { waLink } from "@/lib/wa";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: { absolute: getT(locale)("Подарок: книга о произношении, ExamAssist") } };
}

const CLEAR = [
  ["C", "Chunk", "Говорите мыслями по 3–6 слов, пауза между ними"],
  ["L", "Lean", "Одно слово в каждой мысли звучит дольше и выше"],
  ["E", "End", "Договаривайте последний звук каждого слова"],
  ["A", "Aim", "Тренируйте только те звуки, которые путаете"],
  ["R", "Replay", "Запишите, послушайте, исправьте одно, повторите"],
];

export default async function Gift({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getT(locale);
  const gift = tr(locale, GIFT);
  const to = (p: string) => localPath(locale, p);
  return (
    <>
      <Header locale={locale} path="/gift" />
      <section className="overflow-hidden bg-sun">
        <div className="wrap grid items-center gap-8 pb-14 pt-4 md:grid-cols-[1.1fr_1fr]">
          <div>
            <Link href={to("/")} className="flex min-h-11 w-fit items-center gap-2 font-semibold hover:underline"><Icon name="back" /> {t("На главную")}</Link>
            <p className="mt-6 font-bold">{t("Подарок от нас")}</p>
            <h1 className="mt-2 text-[clamp(2.1rem,5vw,3.6rem)]">{gift.title} {gift.titleLine2}</h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed">{t("Авторская книга о том, как быстро сделать английскую речь понятной. Объяснения на русском, казахском или английском, примеры на английском. Подходит для Speaking на TOEFL и Duolingo.")}</p>
            <p className="mt-7 font-bold">{t("Скачать PDF")}</p>
            <div className="mt-3 flex flex-wrap gap-3">{tr(locale, BOOKS).map((b) => (<a key={b.lang} href={b.pdf} download className="btn btn-forest"><Icon name="down" /> {b.label}</a>))}</div>
            <ul className="mt-8 grid gap-2.5">{gift.inside.map((x) => (<li key={x} className="flex gap-3 leading-snug"><Icon name="check" className="mt-0.5" />{x}</li>))}</ul>
          </div>
          <div className="flex justify-center"><GiftBook locale={locale} /></div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="text-[clamp(1.5rem,2.8vw,2.2rem)]">{t("Метод CLEAR")}</h2>
          <ol className="mt-8 border-t border-line">
            {CLEAR.map(([l, w, d]) => (<li key={l} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-b border-line py-5 md:grid-cols-[5rem_12rem_1fr]"><span className="display text-4xl text-accent">{l}</span><b className="text-xl">{w}</b><span className="col-start-2 text-lg text-ink-soft md:col-start-3">{t(d)}</span></li>))}
          </ol>
        </div>
      </section>
      <section className="bg-paper-deep py-16 sm:py-20">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-[clamp(1.5rem,2.8vw,2.2rem)]">{t("Хотите ещё больше?")}</h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed">{t("Предлагаем сотрудничество:")} <b>{REFERRAL.amount}</b> {t("за каждого клиента, которого вы приведёте.")}</p>
          </div>
          <a href={waLink(tr(locale, REFERRAL.whatsappMessage))} target="_blank" rel="noreferrer" className="btn btn-forest shrink-0">{t("Стать партнёром")}</a>
        </div>
      </section>
      <Footer locale={locale} title="Мы на связи" />
    </>
  );
}
