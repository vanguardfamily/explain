import {
  APPS,
  CONNECTORS,
  DET_AI,
  DET_TASKS,
  PRONUNCIATION,
  TIPS,
  TOEFL_TASKS,
  TYPING_URL,
} from "@/content/guide";
import { StepLabel } from "./StepLabel";

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl sm:text-2xl">{children}</h3>;
}

/* Шаг 4 — Speaking & Writing для Duolingo или TOEFL. */
export function SpeakingGuide({ variant, step }: { variant: "det" | "toefl"; step: string }) {
  const isDet = variant === "det";
  const jumps: [string, string][] = [
    ["#sw-scoring", "Как оценивают"],
    ["#sw-tasks", isDet ? "Задания Duolingo" : "Задания TOEFL"],
    ["#sw-pron", "Произношение"],
    ["#sw-links", "Слова-связки"],
    ["#sw-tips", "15 лайфхаков"],
    ["#sw-apps", "Приложения"],
  ];

  return (
    <section id="speaking" className="section-y scroll-mt-28 border-b-2 border-ink tint-gray">
      <div className="container-x">
        <StepLabel n={step}>Шаг {Number(step)}</StepLabel>
        <h2 className="mt-3 text-[clamp(1.85rem,3.5vw,3rem)]">Speaking &amp; Writing — полное руководство</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Изучите весь материал до дня экзамена: как оценивают, какие будут задания и как улучшить речь.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {jumps.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="chip !py-1.5 !text-sm">
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* scoring */}
        <div id="sw-scoring" className="mt-14 scroll-mt-32">
          <SubHeading>📊 Как вас оценивают</SubHeading>
          {isDet ? (
            <div className="card mt-5 p-6 lg:max-w-3xl">
              <p className="text-sm text-ink-soft">
                Speaking в Duolingo оценивает <strong className="text-ink">искусственный интеллект</strong>, а не человек. Алгоритм смотрит на:
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {DET_AI.map((d) => (
                  <li key={d.title} className="rounded-2xl bg-paper-deep p-4">
                    <span className="text-2xl" aria-hidden="true">{d.icon}</span>
                    <span className="mt-2 block text-sm font-semibold">{d.title}</span>
                    <span className="block text-xs text-ink-soft">{d.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="card mt-5 p-6 lg:max-w-3xl">
              <p className="text-sm text-ink-soft">С 2026 года баллы TOEFL выставляются по шкале 1–6. В речи оцениваются:</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {[
                  ["🎯", "Произношение и темп", "Чёткие звуки, ровный темп, естественная интонация."],
                  ["🧩", "Язык", "Грамматика и словарный запас — точность важнее сложности."],
                  ["🧭", "Содержание", "Ответ по теме, логичный и полный."],
                ].map(([i, t, d]) => (
                  <li key={t} className="rounded-2xl bg-paper-deep p-4">
                    <span className="text-2xl" aria-hidden="true">{i}</span>
                    <span className="mt-2 block text-sm font-semibold">{t}</span>
                    <span className="block text-xs text-ink-soft">{d}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-2xl border-2 border-ink bg-sun/40 p-3 text-xs">
                💡 Хорошее произношение с простой грамматикой обычно оценивается выше, чем идеальная грамматика с неразборчивой речью.
              </p>
            </div>
          )}
        </div>

        {/* tasks */}
        <div id="sw-tasks" className="mt-14 scroll-mt-32">
          {isDet ? (
            <>
              <SubHeading>🟢 3 типа Speaking-заданий Duolingo</SubHeading>
              <ol className="mt-5 grid gap-4 lg:grid-cols-3">
                {DET_TASKS.map((t, i) => (
                  <li key={t.title} className="card flex flex-col p-6">
                    <span className="data flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm text-paper">
                      {i + 1}
                    </span>
                    <h4 className="mt-4 text-lg">{t.title}</h4>
                    <p className="mt-2 flex-1 text-sm text-ink-soft">{t.text}</p>
                    <p className="mt-4 rounded-2xl bg-accent-soft p-3 text-sm">
                      <strong>{t.hintLabel}:</strong> {t.hint}
                    </p>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <SubHeading>🔵 Задания TOEFL 2026</SubHeading>
              <p className="mt-2 text-sm text-ink-soft">Speaking и Writing в обновлённом формате — что делать и как отвечать.</p>
              <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {TOEFL_TASKS.map((t) => (
                  <li key={t.title} className="card flex flex-col p-6">
                    <span
                      className={
                        "label self-start rounded-full px-2.5 py-1 " +
                        (t.part === "Speaking" ? "bg-ink text-paper" : "bg-sun text-ink")
                      }
                    >
                      {t.part}
                    </span>
                    <h4 className="mt-3 text-lg">{t.title}</h4>
                    <p className="mt-2 flex-1 text-sm text-ink-soft">{t.text}</p>
                    <p className="mt-4 rounded-2xl bg-accent-soft p-3 text-sm">
                      <strong>Как:</strong> {t.hint}
                    </p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* pronunciation */}
        <div id="sw-pron" className="mt-14 scroll-mt-32">
          <SubHeading>🔤 Произношение — самые частые ошибки</SubHeading>
          <div className="card mt-5 overflow-hidden">
            <div className="hidden grid-cols-2 border-b-2 border-ink bg-ink text-paper sm:grid">
              <p className="label px-5 py-3">Ошибка</p>
              <p className="label border-l-2 border-paper/20 px-5 py-3 text-sun">Как исправить</p>
            </div>
            <ul className="divide-y-2 divide-ink/10">
              {PRONUNCIATION.map((p) => (
                <li key={p.mistake} className="grid sm:grid-cols-2">
                  <p className="px-5 pt-4 text-sm font-semibold sm:py-4">
                    <span className="mr-1 text-danger sm:hidden">✕</span>
                    {p.mistake}
                  </p>
                  <p className="px-5 pb-4 pt-2 text-sm text-ink-soft sm:border-l-2 sm:border-ink/10 sm:py-4">
                    <span className="mr-1 text-accent sm:hidden">✓</span>
                    {p.fix}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* connectors */}
        <div id="sw-links" className="mt-14 scroll-mt-32">
          <SubHeading>🔗 Слова-связки — выучите все</SubHeading>
          <p className="mt-2 text-sm text-ink-soft">Делают речь и письмо связными и звучащими профессионально.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONNECTORS.map((c) => (
              <div key={c.group} className="card p-5">
                <p className="label text-accent">{c.group}</p>
                <ul className="mt-3 grid gap-2">
                  {c.words.map((w) => (
                    <li key={w} className="rounded-xl bg-paper-deep px-3 py-1.5 text-sm font-semibold">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* tips */}
        <div id="sw-tips" className="mt-14 scroll-mt-32">
          <SubHeading>⚡ 15 главных лайфхаков</SubHeading>
          <ol className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TIPS.map((t, i) => (
              <li key={t.title} className="card card-glow flex gap-4 p-5">
                <span className="font-display text-2xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h4 className="text-base">{t.title}</h4>
                  <p className="mt-1.5 text-sm text-ink-soft">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* apps */}
        <div id="sw-apps" className="mt-14 scroll-mt-32">
          <SubHeading>📱 Приложения для тренировки</SubHeading>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {APPS.map((a) => (
              <li key={a.name}>
                <a href={a.url} target="_blank" rel="noreferrer" className="card card-glow flex items-center gap-3 p-4">
                  <span className="text-2xl" aria-hidden="true">{a.icon}</span>
                  <span>
                    <span className="block text-sm font-semibold">{a.name}</span>
                    <span className="block text-xs text-ink-soft">{a.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* typing */}
        <div className="mt-10 flex flex-col gap-5 rounded-3xl border-2 border-ink bg-ink p-6 text-paper sm:flex-row sm:items-center sm:p-8">
          <span className="text-4xl" aria-hidden="true">⌨️</span>
          <div className="flex-1">
            <p className="font-display text-lg text-paper">Writing — тренируйте скорость печати</p>
            <p className="mt-2 text-sm text-paper/70">
              Чем быстрее и точнее вы печатаете, тем больше мыслей успеваете изложить. Хотя бы 10 минут в день.
            </p>
          </div>
          <a href={TYPING_URL} target="_blank" rel="noreferrer" className="btn btn-sun shrink-0">
            Открыть blindtyping.com →
          </a>
        </div>
      </div>
    </section>
  );
}
