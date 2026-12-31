"use client";

import Link from "next/link";
import { useState } from "react";
import { deckPdf, type ExamPage, type SUPPORT } from "@/content/guide";
import type { ExamView } from "@/content/localize";
import { getT } from "@/i18n/ui";
import { localPath, type Locale } from "@/lib/i18n";
import { Block } from "./Block";
import { CameraScheme } from "./CameraScheme";
import { Checklist } from "./Checklist";
import { ExamLogo } from "./ExamLogo";
import { Icon } from "./Icon";
import { PriceBuilder } from "./PriceBuilder";
import { AllowBan, Support } from "./Shared";
import { Videos } from "./Videos";

const NAV = [
  ["apps", "Приложения"],
  ["prep", "Подготовка"],
  ["tasks", "Задания"],
  ["checklist", "Чеклист"],
  ["rules", "Правила"],
  ["support", "Сопровождение"],
  ["price", "Оплата"],
];
const PDF_LANGS = [["ru", "RU"], ["kk", "KZ"], ["en", "EN"]];
const DEVICE: Record<string, string> = { computer: "На компьютер", phone: "На телефон", account: "Для заметок" };

export function ExamGuide({ page, list, support, checked, locale }: { page: ExamPage; list: ExamView[]; support: typeof SUPPORT; checked: string; locale: Locale }) {
  const t = getT(locale);
  const to = (p: string) => localPath(locale, p);
  const [id, setId] = useState(list[0].id);
  const e = list.find((x) => x.id === id) ?? list[0];

  return (
    <>
      <section className="forest">
        <div className="wrap pb-14 pt-4 sm:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href={to("/")} className="flex min-h-11 items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> {t("Все экзамены")}</Link>
            {list.length > 1 ? (
              <div role="tablist" aria-label={t("Экзамен")} className="flex rounded-xl bg-black/25 p-1">
                {list.map((x) => (
                  <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)} className={"min-h-11 rounded-lg px-6 font-bold " + (x.id === id ? "bg-sun text-ink" : "hover:text-sun")}>{x.short}</button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1fr_24rem]">
            <div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {page.logos[0].src ? <ExamLogo logo={page.logos[0]} big /> : null}
                <span className="flex items-center gap-2 font-bold text-sun"><Icon name="computer" size={24} />{t("Онлайн-экзамен")}</span>
              </div>
              <h1 className="mt-5 text-[clamp(2rem,4.6vw,3.4rem)]">{e.name}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/85">{e.lead}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={to(`/${page.slug}/registration`)} className="btn btn-sun">{t("Как записаться")} <Icon name="arrow" /></Link>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
                <p className="w-full font-bold sm:w-auto">{t("Презентация PDF")}</p>
                {PDF_LANGS.map(([lang, label]) => (
                  <a key={lang} href={deckPdf(e.pdf, lang)} download className="btn btn-line !min-h-11 !px-4 !py-2"><Icon name="down" /> {label}</a>
                ))}
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl">
              {e.facts.map((f) => (
                <div key={f.label} className="bg-white/10 p-5">
                  <dt className="text-[0.95rem] text-paper/70">{f.label}</dt>
                  <dd className="display mt-1.5 text-[1.15rem] text-sun">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <nav aria-label={t("Разделы гида")} className="sticky top-0 z-40 bg-sun">
        <ul className="wrap noscroll flex gap-1 overflow-x-auto">
          {NAV.map(([h, n]) => (
            <li key={h} className="shrink-0"><a href={"#" + h} className="flex min-h-12 items-center px-3 text-[0.95rem] font-bold hover:underline hover:underline-offset-4">{t(n)}</a></li>
          ))}
        </ul>
      </nav>

      <div key={e.id}>
        <div className="wrap pt-8">
          <Link href={to("/typing")} className="flex items-center gap-4 rounded-2xl bg-white p-5 hover:text-accent">
            <Icon name="keyboard" size={28} className="text-accent" />
            <span className="flex-1 leading-snug"><b>{t("Печатаете медленно?")}</b> <span className="text-ink-soft">{t("20–30 минут в день на тренажёре, и Writing успеете дописать")}</span></span>
            <Icon name="arrow" />
          </Link>
        </div>
        <Block id="apps" title={t("Что подготовить заранее")} text={t("В день экзамена на загрузку и проверку времени не будет.")}>
          <ol className="grid gap-4">
            {e.apps.map((a) => (
              <li key={a.name} className="grid gap-6 rounded-2xl bg-white p-6 sm:p-8 md:grid-cols-[1fr_1.15fr] md:gap-10">
                <div>
                  <p className="flex items-center gap-2 font-semibold text-accent"><Icon name={a.device} size={24} />{t(DEVICE[a.device])}</p>
                  <h3 className="mt-3 text-xl">{a.name}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{a.what}</p>
                  <p className="mt-4 inline-block rounded-lg bg-sun px-3 py-1.5 text-[0.95rem] font-bold leading-snug">{a.when}</p>
                </div>
                <div>
                  <ol className="grid gap-3">
                    {a.steps.map((s, i) => (<li key={s} className="flex gap-3 leading-snug"><b className="w-5 shrink-0 text-accent">{i + 1}</b>{s}</li>))}
                  </ol>
                  <a href={a.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 font-bold text-accent underline underline-offset-4">{a.urlLabel}<Icon name="out" size={18} /></a>
                </div>
              </li>
            ))}
          </ol>
          {e.id === "csca" ? <CameraScheme locale={locale} /> : null}
        </Block>

        <Block id="prep" tone="bg-paper-deep" title={t("Видео и материалы")} text={t("Посмотрите по порядку, начиная с первого.")}>
          <Videos videos={e.videos} locale={locale} />
          <ul className="mt-8 border-t border-line">
            {e.links.map((l) => (
              <li key={l.url} className="border-b border-line">
                <a href={l.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-4 hover:text-accent">
                  <span><b className="block">{l.title}</b><span className="text-ink-soft">{l.note}</span></span><Icon name="out" />
                </a>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="tasks" title={e.tasksTitle} text={t("Что будет на экзамене и как к этому подойти.")}>
          <ul className="divide-y divide-line border-y border-line">
            {e.tasks.map((x) => (
              <li key={x.title} className="grid gap-3 py-6 md:grid-cols-[1fr_1fr] md:gap-10">
                <div>
                  <h3 className="text-lg">{x.title}</h3>
                  <p className="mt-1.5 font-semibold text-accent">{x.group}{x.meta ? `, ${x.meta}` : ""}</p>
                  <p className="mt-1.5 text-ink-soft">{x.text}</p>
                </div>
                <p className="self-start rounded-xl bg-white p-4 leading-relaxed">{x.how}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="checklist" tone="bg-paper-deep" title={t("Чеклист")} text={t("Отметки сохранятся на этом устройстве, можно закрыть и вернуться.")}>
          <div className="rounded-2xl bg-white p-6 sm:p-8"><Checklist id={e.id} groups={e.checklist} locale={locale} /></div>
        </Block>

        <Block id="rules" title={t("Правила онлайн-экзамена")} text={t("За нарушение результат могут аннулировать без возврата денег.")}>
          <AllowBan exam={e} locale={locale} />
          <Link href={to("/rules")} className="mt-5 inline-flex items-center gap-1.5 font-bold text-accent underline underline-offset-4">{t("Что надеть и как подготовить комнату")}<Icon name="arrow" size={18} /></Link>
        </Block>

        <Block id="support" tone="bg-paper-deep" title={t("Как мы вас сопровождаем")} text={t("Приезжаем, готовим технику и вас, а после экзамена помогаем с результатом.")}>
          <Support support={support} />
          <h3 className="mt-10 text-xl">{t("Когда ждать результат")}</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">{e.after.map((x) => (<li key={x} className="py-3.5">{x}</li>))}</ul>
        </Block>

        <Block id="price" title={t("Справочно: сколько берёт организатор")} text={t("Экзамен вы оплачиваете сами на официальном сайте, не нам. Отметьте свою ситуацию, и сумма пересчитается.")}>
          <PriceBuilder pricing={e.pricing} checked={checked} locale={locale} />
        </Block>
      </div>
    </>
  );
}
