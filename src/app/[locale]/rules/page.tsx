import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Block } from "@/components/Block";
import { CameraScheme } from "@/components/CameraScheme";
import { ExamScene } from "@/components/ExamScene";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { AllowBan } from "@/components/Shared";
import { EXAMS } from "@/content/guide";
import { examViews } from "@/content/localize";
import { getT } from "@/i18n/ui";
import { isLocale, localPath } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: { absolute: `${getT(locale)("Правила прокторинга")}, ExamAssist` } };
}

const WEAR = [
  ["face", "Лицо и уши открыты", "Уберите волосы за уши. Маска запрещена."],
  ["watch", "Без украшений и часов", "Снимите всё: кольца, серьги, цепочки, браслеты и часы."],
  ["shirt", "Чёрный верх с закрытой шеей", "Водолазка или кофта под горло, без капюшона. Религиозный головной убор можно, если видны уши."],
];
const ROOM = [
  ["door", "Отдельная комната", "Дверь закрыта, окна занавешены, в доме тихо."],
  ["desk", "Пустой стол", "Компьютер, документ и то, что разрешает ваш экзамен."],
  ["screen", "Один экран", "Второй монитор отключите от сети."],
  ["plug", "Зарядка и интернет", "Ноутбук и телефон в розетке, видео и загрузки в доме остановлены."],
];

function Rows({ rows, locale }: { rows: string[][]; locale: string }) {
  const t = getT(locale);
  return (
    <ul className={"grid gap-3 sm:grid-cols-2 " + (rows.length === 3 ? "lg:grid-cols-3" : "")}>
      {rows.map(([a, h, d]) => (
        <li key={h} className="group rounded-2xl bg-white p-6">
          <Art name={a} size={80} />
          <h3 className="mt-6 text-lg">{t(h)}</h3>
          <p className="mt-2 leading-snug text-ink-soft">{t(d)}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function Rules({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getT(locale);
  const to = (p: string) => localPath(locale, p);
  return (
    <>
      <Header locale={locale} path="/rules" />
      <section className="forest">
        <div className="wrap grid items-end gap-8 pt-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:pb-16">
          <Link href={to("/")} className="flex min-h-11 w-fit items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> {t("На главную")}</Link>
          <h1 className="mt-6 max-w-3xl text-[clamp(1.75rem,4vw,3rem)]">{t("Правила онлайн-экзамена с проктором")}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/85">{t("Общие требования, ниже отличия каждого теста.")}</p>
          </div>
          <ExamScene label={t("Человек за пустым столом: шторы закрыты, телефон сбоку, дверь закрыта")} />
        </div>
      </section>
      <Block title={t("Что надеть")}><Rows rows={WEAR} locale={locale} /></Block>
      <Block title={t("Комната и техника")} tone="bg-paper-deep"><Rows rows={ROOM} locale={locale} /></Block>
      {examViews(locale, EXAMS.map((e) => e.id)).map((e, i) => (<Block key={e.id} title={e.short} tone={i % 2 ? "bg-paper-deep" : ""}><AllowBan exam={e} locale={locale} />{e.id === "csca" ? <CameraScheme locale={locale} /> : null}</Block>))}
      <Footer locale={locale} />
    </>
  );
}
