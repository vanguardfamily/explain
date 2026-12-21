"use client";

import Link from "next/link";
import { useState } from "react";
import { AFTER, BEFORE, EXAMS, PREP, PROCTOR, type Exam } from "@/content/guide";
import { StepLabel } from "./StepLabel";

function Tabs({ list, value, onChange }: { list: Exam[]; value: string; onChange: (id: string) => void }) {
  return (
    <div role="tablist" aria-label="Экзамен" className="flex gap-2">
      {list.map((e) => {
        const on = e.id === value;
        return (
          <button
            key={e.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(e.id)}
            className={
              "rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold transition-colors " +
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

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)]">{children}</h2>;
}

/* ---------- Checklist with progress ---------- */
function Checklist({ exam }: { exam: Exam }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const total = exam.checklist.length;
  const count = exam.checklist.filter((c) => done[`${exam.id}:${c.title}`]).length;
  const pct = Math.round((count / total) * 100);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b-2 border-ink bg-ink px-5 py-4 text-paper">
        <p className="font-display text-base text-paper">Мой чеклист</p>
        <p className="data text-sm text-sun">
          {count} / {total} готово
        </p>
      </div>
      <div className="h-2 bg-paper-deep">
        <div className="h-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      <ul className="divide-y-2 divide-ink/10">
        {exam.checklist.map((c) => {
          const key = `${exam.id}:${c.title}`;
          const on = !!done[key];
          return (
            <li key={key}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setDone((d) => ({ ...d, [key]: !d[key] }))}
                className="flex w-full items-start gap-3.5 px-5 py-4 text-left transition-colors hover:bg-accent-soft/50"
              >
                <span
                  className={
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-ink transition-colors " +
                    (on ? "bg-accent text-paper" : "bg-white")
                  }
                  aria-hidden="true"
                >
                  {on ? "✓" : ""}
                </span>
                <span className={on ? "opacity-55" : ""}>
                  <span className={"block font-semibold " + (on ? "line-through" : "")}>{c.title}</span>
                  <span className="block text-sm text-ink-soft">{c.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {count === total ? (
        <p className="border-t-2 border-ink bg-sun px-5 py-3 text-sm font-semibold">🎉 Всё готово — вы полностью подготовлены!</p>
      ) : (
        <p className="border-t-2 border-ink/10 px-5 py-3 text-xs text-ink-soft">Нажимайте на пункты, чтобы отмечать готовое.</p>
      )}
    </div>
  );
}

/* Тело страницы экзамена: все шаги; для GMAT/GRE — общие вкладки. */
export function ExamBody({
  examIds,
  speaking,
}: {
  examIds: string[];
  speaking?: React.ReactNode;
}) {
  const list = EXAMS.filter((e) => examIds.includes(e.id));
  const [id, setId] = useState(list[0].id);
  const exam = list.find((e) => e.id === id) ?? list[0];
  const multi = list.length > 1;
  const prep = PREP[exam.id] ?? [];
  const afterStep = speaking ? "05" : "04";

  return (
    <>
      {multi ? (
        <div className="sticky top-[6.6rem] z-30 border-b-2 border-ink bg-paper/95 backdrop-blur-sm xl:top-16">
          <div className="container-x flex items-center gap-3 py-3">
            <span className="label text-ink-soft">Ваш экзамен:</span>
            <Tabs list={list} value={id} onChange={setId} />
          </div>
        </div>
      ) : null}

      {/* 01 — ABOUT */}
      <section id="exam" className="section-y scroll-mt-32 border-b-2 border-ink">
        <div className="container-x">
          <StepLabel n="01">Шаг 1</StepLabel>
          <H2>Об экзамене {exam.short}</H2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {exam.stats.map((s, i) => (
              <div
                key={s.label}
                className={"card p-5 " + (i === 0 ? "!bg-sun" : i === 1 ? "!bg-ink text-paper" : "")}
              >
                <p className={"label " + (i === 1 ? "text-sun" : "text-ink-soft")}>{s.label}</p>
                <p className="font-display mt-2 text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">{s.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="card p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-display text-lg">{exam.name}</p>
                <span className="data rounded-full bg-accent px-3 py-1 text-xs text-paper">{exam.badge}</span>
              </div>
              <p className="mt-4 leading-relaxed text-ink-soft">{exam.note}</p>
              <a
                href={exam.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                🌐 Официальный сайт: {exam.officialLabel} ↗
              </a>
            </div>
            <div className="card p-6 lg:col-span-5">
              <p className="label text-ink-soft">Разделы экзамена</p>
              <ol className="mt-4 grid gap-2.5">
                {exam.sections.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 rounded-2xl bg-paper-deep px-4 py-3">
                    <span className="data flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-paper">
                      {i + 1}
                    </span>
                    <span className="font-semibold">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — OFFICIAL PREP */}
      <section id="materials" className="section-y scroll-mt-32 border-b-2 border-ink tint-gray">
        <div className="container-x">
          <StepLabel n="02">Шаг 2</StepLabel>
          <H2>Официальная подготовка</H2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Видео и материалы от самого организатора экзамена — смотрите и тренируйтесь до дня теста.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {prep.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card card-glow group flex h-full items-start gap-4 p-5"
                >
                  <span
                    className={
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg transition-colors " +
                      (p.kind === "video" ? "bg-ink text-paper group-hover:bg-accent" : "bg-sun text-ink")
                    }
                    aria-hidden="true"
                  >
                    {p.kind === "video" ? "▶" : "📘"}
                  </span>
                  <span className="flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{p.title}</span>
                      {p.free ? (
                        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-paper">
                          бесплатно
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1 block text-sm text-ink-soft">{p.note}</span>
                    <span className="label mt-3 block text-accent">{p.kind === "video" ? "Смотреть ↗" : "Открыть ↗"}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 — CHECKLIST + RULES */}
      <section id="checklist" className="section-y scroll-mt-32 border-b-2 border-ink">
        <div className="container-x">
          <StepLabel n="03">Шаг 3</StepLabel>
          <H2>Перед экзаменом</H2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Checklist key={exam.id} exam={exam} />
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="label text-danger">Правила прокторинга</p>
                  <p className="mt-1 text-sm text-ink-soft">Нарушение может стоить аннулирования результата.</p>
                </div>
                <Link href="/rules" className="shrink-0 text-sm font-semibold text-accent hover:underline">
                  Все правила →
                </Link>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {PROCTOR.rules.map((r) => (
                  <li key={r.title} className="rounded-3xl border-2 border-ink bg-white p-4">
                    <span className="text-2xl" aria-hidden="true">{r.icon}</span>
                    <p className="mt-2 text-sm font-semibold leading-tight">{r.title}</p>
                    <p className="mt-1 text-xs text-ink-soft">{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {speaking}

      {/* BEFORE / AFTER */}
      <section id="after" className="section-y scroll-mt-32 border-b-2 border-ink">
        <div className="container-x">
          <StepLabel n={afterStep}>Шаг {Number(afterStep)}</StepLabel>
          <H2>До и после экзамена</H2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="card p-6 sm:p-8">
              <p className="label text-accent">Что мы делаем до экзамена</p>
              <ol className="mt-5 grid gap-4">
                {BEFORE.map((b, i) => (
                  <li key={b} className="flex gap-4">
                    <span className="data flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-paper">
                      {i + 1}
                    </span>
                    <p className="pt-1">{b}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="card !bg-ink p-6 text-paper sm:p-8">
              <p className="label text-sun">После экзамена</p>
              <ul className="mt-4 divide-y divide-paper/15">
                {(AFTER[exam.id] ?? []).map((a) => (
                  <li key={a.label} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-paper/80">{a.label}</span>
                    <span className="data text-right text-sm text-sun">{a.value}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-paper/70">
                Мы на связи до получения официального сертификата и поможем отправить баллы в университеты.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
