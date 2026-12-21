import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Block } from "@/components/Block";
import { ExamScene } from "@/components/ExamScene";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { AllowBan } from "@/components/Shared";
import { EXAMS } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "Правила прокторинга, ExamAssist" } };

const WEAR = [
  ["face", "Лицо и уши открыты", "Уберите волосы за уши. Маска запрещена."],
  ["watch", "Без украшений и часов", "Обручальное кольцо обычно разрешают."],
  ["shirt", "Удобная простая одежда", "Без капюшона и шапки. Религиозный головной убор можно, если видны уши."],
];
const ROOM = [
  ["door", "Отдельная комната", "Дверь закрыта, окна занавешены. Во время теста в комнате только вы."],
  ["desk", "Пустой стол", "Компьютер, документ и то, что разрешает ваш экзамен."],
  ["lamp", "Свет в лицо", "Лампа перед вами, а не за спиной."],
  ["screen", "Один экран", "Второй монитор отключите от сети."],
  ["plug", "Зарядка и интернет", "Ноутбук и телефон в розетке, видео и загрузки в доме остановлены."],
];

function Rows({ rows }: { rows: string[][] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(([a, t, d], i) => (
        <li key={t} className={"group rounded-2xl bg-white p-6 " + (i === 0 && rows.length === 5 ? "sm:col-span-2" : "")}>
          <Art name={a} size={80} />
          <h3 className="mt-6 text-lg">{t}</h3>
          <p className="mt-2 leading-snug text-ink-soft">{d}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function Rules({ params }: { params: Promise<{ locale: string }> }) {
  if (!isLocale((await params).locale)) notFound();
  return (
    <>
      <Header />
      <section className="forest">
        <div className="wrap grid items-end gap-8 pt-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:pb-16">
          <Link href="/" className="flex min-h-11 w-fit items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> На главную</Link>
          <h1 className="mt-6 max-w-3xl text-[clamp(1.75rem,4vw,3rem)]">Правила онлайн-экзамена с проктором</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/85">Общие требования для сдачи из дома, ниже отличия каждого теста.</p>
          </div>
          <ExamScene />
        </div>
      </section>
      <Block title="Что надеть"><Rows rows={WEAR} /></Block>
      <Block title="Комната и техника" tone="bg-paper-deep"><Rows rows={ROOM} /></Block>
      {EXAMS.map((e, i) => (<Block key={e.id} title={e.short} tone={i % 2 ? "bg-paper-deep" : ""}><AllowBan allowed={e.allowed} banned={e.banned} /></Block>))}
      <Footer />
    </>
  );
}
