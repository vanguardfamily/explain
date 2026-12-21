"use client";

import Link from "next/link";
import { useState } from "react";
import { getExams, type ExamPage } from "@/content/guide";
import { Block } from "./Block";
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
const DEVICE: Record<string, string> = { computer: "На компьютер", phone: "На телефон", account: "Для заметок" };

export function ExamGuide({ page }: { page: ExamPage }) {
  const list = getExams(page.exams);
  const [id, setId] = useState(list[0].id);
  const e = list.find((x) => x.id === id) ?? list[0];

  return (
    <>
      <section className="forest">
        <div className="wrap pb-14 pt-4 sm:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/" className="flex min-h-11 items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> Все экзамены</Link>
            {list.length > 1 ? (
              <div role="tablist" aria-label="Экзамен" className="flex rounded-xl bg-black/25 p-1">
                {list.map((x) => (
                  <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)} className={"min-h-11 rounded-lg px-6 font-bold " + (x.id === id ? "bg-sun text-ink" : "hover:text-sun")}>{x.short}</button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1fr_24rem]">
            <div>
              {page.logos[0].src ? <ExamLogo logo={page.logos[0]} big /> : null}
              <h1 className="mt-5 text-[clamp(2rem,4.6vw,3.4rem)]">{e.name}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/85">{e.lead}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={`/${page.slug}/registration`} className="btn btn-sun">Как записаться <Icon name="arrow" /></Link>
                <a href={e.pdf} download className="btn btn-line"><Icon name="down" /> Скачать PDF-презентацию</a>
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

      <nav aria-label="Разделы гида" className="sticky top-0 z-40 bg-sun">
        <ul className="wrap noscroll flex gap-1 overflow-x-auto">
          {NAV.map(([h, t]) => (
            <li key={h} className="shrink-0"><a href={"#" + h} className="flex min-h-12 items-center px-3 text-[0.95rem] font-bold hover:underline hover:underline-offset-4">{t}</a></li>
          ))}
        </ul>
      </nav>

      <div key={e.id}>
        <div className="wrap pt-8">
          <Link href="/typing" className="flex items-center gap-4 rounded-2xl bg-white p-5 hover:text-accent">
            <Icon name="keyboard" size={28} className="text-accent" />
            <span className="flex-1 leading-snug"><b>Печатаете медленно?</b> <span className="text-ink-soft">10 минут в день на тренажёре, и Writing успеете дописать</span></span>
            <Icon name="arrow" />
          </Link>
        </div>
        <Block id="apps" title="Что подготовить заранее" text="В день экзамена на загрузку и проверку времени не будет.">
          <ol className="grid gap-4">
            {e.apps.map((a) => (
              <li key={a.name} className="grid gap-6 rounded-2xl bg-white p-6 sm:p-8 md:grid-cols-[1fr_1.15fr] md:gap-10">
                <div>
                  <p className="flex items-center gap-2 font-semibold text-accent"><Icon name={a.device} size={24} />{DEVICE[a.device]}</p>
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
        </Block>

        <Block id="prep" tone="bg-paper-deep" title="Видео и материалы" text="Посмотрите по порядку, начиная с первого.">
          <Videos videos={e.videos} />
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

        <Block id="tasks" title={e.tasksTitle} text="Что будет на экзамене и как к этому подойти.">
          <ul className="divide-y divide-line border-y border-line">
            {e.tasks.map((t) => (
              <li key={t.title} className="grid gap-3 py-6 md:grid-cols-[1fr_1fr] md:gap-10">
                <div>
                  <h3 className="text-lg">{t.title}</h3>
                  <p className="mt-1.5 font-semibold text-accent">{t.group}{t.meta ? `, ${t.meta}` : ""}</p>
                  <p className="mt-1.5 text-ink-soft">{t.text}</p>
                </div>
                <p className="self-start rounded-xl bg-white p-4 leading-relaxed">{t.how}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="checklist" tone="bg-paper-deep" title="Чеклист" text="Отметки сохранятся на этом устройстве, можно закрыть и вернуться.">
          <div className="rounded-2xl bg-white p-6 sm:p-8"><Checklist id={e.id} groups={e.checklist} /></div>
        </Block>

        <Block id="rules" title="Правила экзамена" text="За нарушение результат могут аннулировать без возврата денег.">
          <AllowBan allowed={e.allowed} banned={e.banned} />
          <Link href="/rules" className="mt-5 inline-flex items-center gap-1.5 font-bold text-accent underline underline-offset-4">Что надеть и как подготовить комнату<Icon name="arrow" size={18} /></Link>
        </Block>

        <Block id="support" tone="bg-paper-deep" title="Как мы вас сопровождаем" text="Приезжаем, готовим технику и вас, а после экзамена помогаем с результатом.">
          <Support />
          <h3 className="mt-10 text-xl">Когда ждать результат</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">{e.after.map((x) => (<li key={x} className="py-3.5">{x}</li>))}</ul>
        </Block>

        <Block id="price" title="Справочно: сколько берёт организатор" text="Экзамен вы оплачиваете сами на официальном сайте, не нам. Отметьте свою ситуацию, и сумма пересчитается.">
          <PriceBuilder pricing={e.pricing} />
        </Block>
      </div>
    </>
  );
}
