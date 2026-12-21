import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Block } from "@/components/Block";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { AllowBan } from "@/components/Shared";
import { EXAMS } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "Правила прокторинга, ExamAssist" } };

const WEAR = [
  ["Лицо и уши открыты", "Уберите волосы за уши. Маска запрещена."],
  ["Без украшений и часов", "Обручальное кольцо обычно разрешают."],
  ["Удобная простая одежда", "Без капюшона и шапки. Религиозный головной убор можно, если видны уши."],
];
const ROOM = [
  ["Отдельная комната", "Дверь закрыта, окна занавешены. Во время теста в комнате только вы."],
  ["Пустой стол", "Компьютер, документ и то, что разрешает ваш экзамен."],
  ["Свет в лицо", "Лампа перед вами, а не за спиной."],
  ["Один экран", "Второй монитор отключите от сети."],
  ["Зарядка и интернет", "Ноутбук и телефон в розетке, видео и загрузки в доме остановлены."],
];

function Rows({ rows }: { rows: string[][] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([t, d]) => (<div key={t} className="grid gap-1 py-5 md:grid-cols-2 md:gap-10"><dt className="text-lg font-bold leading-snug">{t}</dt><dd className="text-ink-soft">{d}</dd></div>))}
    </dl>
  );
}

export default async function Rules({ params }: { params: Promise<{ locale: string }> }) {
  if (!isLocale((await params).locale)) notFound();
  return (
    <>
      <Header />
      <section className="forest">
        <div className="wrap pb-14 pt-4">
          <Link href="/" className="flex min-h-11 w-fit items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> На главную</Link>
          <h1 className="mt-6 max-w-3xl text-[clamp(1.75rem,4vw,3rem)]">Правила онлайн-экзамена с проктором</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/85">Общие требования для сдачи из дома, ниже отличия каждого теста.</p>
        </div>
      </section>
      <Block title="Что надеть"><Rows rows={WEAR} /></Block>
      <Block title="Комната и техника" tone="bg-paper-deep"><Rows rows={ROOM} /></Block>
      {EXAMS.map((e, i) => (<Block key={e.id} title={e.short} tone={i % 2 ? "bg-paper-deep" : ""}><AllowBan allowed={e.allowed} banned={e.banned} /></Block>))}
      <Footer />
    </>
  );
}
