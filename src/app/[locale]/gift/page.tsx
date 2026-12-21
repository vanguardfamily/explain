import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contacts } from "@/components/Contacts";
import { GiftBook } from "@/components/GiftBook";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GIFT, REFERRAL } from "@/content/guide";
import { isLocale } from "@/lib/i18n";
import { waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: { absolute: "Подарок от ExamAssist — книга Speak Clear" },
};

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function GiftPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <SiteHeader />

      {/* GIFT */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div className="container-x grid gap-8 py-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Link href="/" className="flex w-fit text-sm font-semibold text-accent hover:underline">
              ← На главную
            </Link>
            <p className="chip chip-sun mt-6 !py-1.5 !text-sm">🎁 Подарок от нас</p>
            <h1 className="mt-5 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05]">
              {GIFT.title} <span className="marker">{GIFT.titleLine2}</span>
            </h1>
            <p className="label mt-3 text-ink-soft">{GIFT.subtitleEn}</p>
            <p className="mt-5 max-w-lg text-ink-soft">{GIFT.descriptionRu}</p>

            <p className="label mt-8 text-accent">Что внутри</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {GIFT.inside.map((x) => (
                <li key={x} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 text-accent" aria-hidden="true">✓</span>
                  {x}
                </li>
              ))}
            </ul>

            <a
              href={waLink(GIFT.whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-green mt-8"
            >
              Получить книгу в WhatsApp →
            </a>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <GiftBook />
          </div>
        </div>
      </section>

      {/* REFERRAL */}
      <section className="section-y border-b-2 border-ink bg-ink text-paper">
        <div className="container-x">
          <p className="label text-sun">Партнёрская программа</p>
          <h2 className="mt-3 max-w-3xl text-[clamp(1.85rem,3.8vw,3.25rem)] text-paper">
            Хотите ещё больше? Получайте{" "}
            <span className="whitespace-nowrap rounded-xl bg-sun px-2 text-ink">{REFERRAL.amount}</span> за каждого приведённого клиента
          </h2>
          <p className="mt-4 max-w-xl text-paper/70">Предлагаем вам сотрудничество — рекомендуйте ExamAssist и зарабатывайте.</p>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {REFERRAL.steps.map((s, i) => (
              <li key={s} className="rounded-3xl border-2 border-paper/20 p-6">
                <span className="font-display text-3xl text-sun">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3">{s}</p>
              </li>
            ))}
          </ol>

          <a
            href={waLink(REFERRAL.whatsappMessage)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sun mt-10"
          >
            Стать партнёром →
          </a>
        </div>
      </section>

      <Contacts heading="Контакты" text="Пишите в любой удобный мессенджер. Подробная информация о нас — на основном сайте." />

      <SiteFooter />
    </>
  );
}
