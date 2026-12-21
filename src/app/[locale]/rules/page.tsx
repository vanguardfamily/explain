import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contacts } from "@/components/Contacts";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PROCTOR } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "Правила прокторинга — ExamAssist" } };

function Grid({ items, tone }: { items: { icon: string; title: string; text: string }[]; tone?: "warn" }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((x) => (
        <li
          key={x.title}
          className={
            "rounded-3xl border-2 p-5 " +
            (tone === "warn" ? "border-danger/30 bg-[#fff5f3]" : "border-ink bg-white")
          }
        >
          <span className="text-3xl" aria-hidden="true">{x.icon}</span>
          <p className="mt-3 font-semibold">{x.title}</p>
          <p className="mt-1 text-sm text-ink-soft">{x.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function RulesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <SiteHeader />
      <section className="border-b-2 border-ink">
        <div className="container-x py-[clamp(2rem,5vw,3.75rem)]">
          <Link href="/" className="flex w-fit text-sm font-semibold text-accent hover:underline">
            ← На главную
          </Link>
          <h1 className="mt-6 text-[clamp(2rem,4.5vw,3.25rem)]">
            Правила <span className="marker">прокторинга</span>
          </h1>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Общие требования для онлайн-экзаменов с наблюдением: Duolingo, TOEFL Home Edition, GMAT Online, GRE at Home и CSCA онлайн. Точные правила своего экзамена проверьте на официальном сайте.
          </p>
        </div>
      </section>

      <section className="section-y border-b-2 border-ink">
        <div className="container-x">
          <p className="label text-accent">01</p>
          <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)]">Что надеть</h2>
          <Grid items={PROCTOR.wear} />
        </div>
      </section>

      <section className="section-y border-b-2 border-ink tint-gray">
        <div className="container-x">
          <p className="label text-accent">02</p>
          <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)]">Что нужно подготовить</h2>
          <Grid items={PROCTOR.need} />
        </div>
      </section>

      <section className="section-y border-b-2 border-ink">
        <div className="container-x">
          <p className="label text-danger">03</p>
          <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)]">Во время теста</h2>
          <p className="mt-2 text-sm text-ink-soft">Нарушение любого пункта может привести к аннулированию результата.</p>
          <Grid items={PROCTOR.rules} tone="warn" />
        </div>
      </section>

      <Contacts />
      <SiteFooter />
    </>
  );
}
