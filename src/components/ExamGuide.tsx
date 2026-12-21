"use client";

import { useState } from "react";
import { EXAMS, RULES, type Exam } from "@/content/guide";
import { StepLabel } from "./StepLabel";

function Tabs({
  list,
  value,
  onChange,
  label,
}: {
  list: Exam[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]"
    >
      {list.map((e) => {
        const on = e.id === value;
        return (
          <button
            key={e.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(e.id)}
            className={
              "shrink-0 rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold transition-colors " +
              (on ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-accent-soft")
            }
          >
            {e.short}
          </button>
        );
      })}
    </div>
  );
}

function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 shrink-0">
      <circle cx="10" cy="10" r="10" fill="var(--accent)" />
      <path d="M5.5 10.2l3 3 6-6.4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/* Шаг 1 (экзамен) и шаг 2 (чеклист); при нескольких экзаменах — общие вкладки. */
export function ExamGuide({ examIds }: { examIds: string[] }) {
  const list = EXAMS.filter((e) => examIds.includes(e.id));
  const [id, setId] = useState(list[0].id);
  const exam = list.find((e) => e.id === id) ?? list[0];
  const multi = list.length > 1;

  return (
    <>
      {/* STEP 1 */}
      <section id="exam" className="section-y scroll-mt-28 border-b-2 border-ink">
        <div className="container-x">
          <StepLabel n="01">Шаг 1</StepLabel>
          <h2 className="mt-3 text-[clamp(1.85rem,3.5vw,3rem)]">Узнайте свой экзамен</h2>
          {multi ? (
            <>
              <p className="mt-3 max-w-xl text-ink-soft">
                Выберите экзамен — информация и чеклист ниже подстроятся под него.
              </p>
              <div className="mt-8">
                <Tabs list={list} value={id} onChange={setId} label="Экзамен" />
              </div>
            </>
          ) : null}

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* overview */}
            <article className="card overflow-hidden lg:col-span-7">
              <header className="flex flex-wrap items-center justify-between gap-3 bg-ink px-6 py-5 text-paper">
                <h3 className="text-xl text-paper">{exam.name}</h3>
                <span className="data rounded-full bg-sun px-3 py-1 text-xs font-medium text-ink">
                  {exam.badge}
                </span>
              </header>
              <dl className="grid grid-cols-2 gap-[2px] border-b-2 border-ink bg-ink sm:grid-cols-4">
                {exam.stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse bg-paper px-4 py-4 text-center">
                    <dt className="mt-0.5 text-xs text-ink-soft">{s.label}</dt>
                    <dd className="data text-lg font-semibold text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="p-6">
                <p className="label text-ink-soft">Разделы экзамена</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exam.sections.map((s) => (
                    <li key={s} className="chip chip-green !py-1.5 !text-sm">
                      <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-2xl border-2 border-ink bg-sun/40 p-4 text-sm">
                  <span aria-hidden="true">💡 </span>
                  {exam.note}
                </p>
                <a
                  href={exam.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                >
                  Официальный сайт: {exam.officialLabel} ↗
                </a>
              </div>
            </article>

            {/* videos */}
            <aside className="lg:col-span-5">
              <p className="label text-ink-soft">🎥 Обязательно к просмотру</p>
              {exam.videos.length > 0 ? (
                <ul className="mt-3 grid gap-3">
                  {exam.videos.map((v) => (
                    <li key={v.url}>
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noreferrer"
                        className="card card-glow group flex items-center gap-4 p-4"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-accent">
                          ▶
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-semibold">{v.title}</span>
                          <span className="block text-xs text-ink-soft">{v.note}</span>
                        </span>
                        <span aria-hidden="true" className="text-ink-soft transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="card mt-3 p-5 text-sm text-ink-soft">
                  Видео-инструкции по {exam.short} пришлёт специалист в WhatsApp. Официальные материалы для подготовки — на{" "}
                  <a href={exam.officialUrl} target="_blank" rel="noreferrer" className="font-semibold text-accent hover:underline">
                    {exam.officialLabel}
                  </a>
                  .
                </div>
              )}
              {exam.id === "toefl" ? (
                <p className="mt-3 rounded-2xl border-2 border-ink bg-paper p-4 text-sm">
                  ⌨️ Тренируйте скорость печати заранее:{" "}
                  <a href="https://blindtyping.com" target="_blank" rel="noreferrer" className="font-semibold text-accent hover:underline">
                    blindtyping.com
                  </a>{" "}
                  — это важно для Writing.
                </p>
              ) : null}
            </aside>
          </div>
        </div>
      </section>

      {/* STEP 2 */}
      <section id="checklist" className="section-y scroll-mt-28 border-b-2 border-ink tint-gray">
        <div className="container-x">
          <StepLabel n="02">Шаг 2</StepLabel>
          <h2 className="mt-3 text-[clamp(1.85rem,3.5vw,3rem)]">Чеклист перед экзаменом</h2>

          {multi ? (
            <div className="mt-8">
              <Tabs list={list} value={id} onChange={setId} label="Чеклист для экзамена" />
            </div>
          ) : null}

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <ul className="grid content-start gap-3 lg:col-span-6">
              {exam.checklist.map((c) => (
                <li key={c.title} className="card flex items-start gap-3 p-4 text-sm">
                  <Check />
                  <span>
                    <strong className="font-semibold">{c.title}</strong> — {c.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="lg:col-span-6">
              <p className="label text-danger">🚫 Правила прокторинга — ваша зона ответственности</p>
              <p className="mt-2 text-sm text-ink-soft">
                Действуют на онлайн-экзаменах с прокторингом. Нарушение может стоить аннулирования результата.
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {RULES.map((r) => (
                  <li
                    key={r.title}
                    className="flex items-start gap-2.5 rounded-2xl border-2 border-danger/30 bg-[#fff5f3] p-3 text-[13px] leading-snug text-[#7a1d14]"
                  >
                    <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger/15 text-[11px] font-bold text-danger">
                      ✕
                    </span>
                    <span>
                      <strong>{r.title}:</strong> {r.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
