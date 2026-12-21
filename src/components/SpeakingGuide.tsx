import { DET_AI, DET_TASKS, TOEFL_TASKS } from "@/content/guide";
import { StepLabel } from "./StepLabel";

/* Шаг 4 — Speaking & Writing: как оценивают и какие задания. */
export function SpeakingGuide({ variant }: { variant: "det" | "toefl" }) {
  const isDet = variant === "det";

  const scoring = isDet
    ? DET_AI.map((d) => ({ icon: d.icon, title: d.title, text: d.text }))
    : [
        { icon: "🎯", title: "Произношение и темп", text: "Чёткие звуки, ровный темп, естественная интонация." },
        { icon: "🧩", title: "Язык", text: "Грамматика и лексика — точность важнее сложности." },
        { icon: "🧭", title: "Содержание", text: "Ответ по теме, логичный и полный." },
      ];

  const tasks = isDet
    ? DET_TASKS.map((t) => ({ part: "Speaking", title: t.title, text: t.text, how: t.hint }))
    : TOEFL_TASKS.map((t) => ({ part: t.part, title: t.title, text: t.text, how: t.hint }));

  return (
    <section id="speaking" className="section-y scroll-mt-32 border-b-2 border-ink tint-gray">
      <div className="container-x">
        <StepLabel n="04">Шаг 4</StepLabel>
        <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)]">Speaking &amp; Writing</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          {isDet
            ? "Как ИИ оценивает вашу речь и какие задания будут на тесте."
            : "Как оценивают ответы и какие задания будут в формате TOEFL 2026."}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* scoring */}
          <aside className="lg:col-span-4">
            <div className="card !bg-ink p-6 text-paper lg:sticky lg:top-36">
              <p className="label text-sun">{isDet ? "Оценивает ИИ" : "Шкала 1–6"}</p>
              <p className="font-display mt-2 text-xl text-paper">Как оценивают</p>
              <ul className="mt-5 grid gap-3">
                {scoring.map((s) => (
                  <li key={s.title} className="flex gap-3 rounded-2xl bg-paper/10 p-3">
                    <span className="text-xl" aria-hidden="true">{s.icon}</span>
                    <span>
                      <span className="block text-sm font-semibold">{s.title}</span>
                      <span className="block text-xs text-paper/70">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-2xl bg-sun p-3 text-xs text-ink">
                💡 Чёткая речь с простой грамматикой обычно оценивается выше, чем сложные фразы с паузами и заминками.
              </p>
            </div>
          </aside>

          {/* tasks */}
          <ol className="grid gap-4 lg:col-span-8">
            {tasks.map((t, i) => (
              <li key={t.title} className="card flex gap-5 p-5 sm:p-6">
                <span className="font-display text-3xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={
                        "rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider " +
                        (t.part === "Speaking" ? "bg-ink text-paper" : "bg-sun text-ink")
                      }
                    >
                      {t.part}
                    </span>
                    <h3 className="text-lg">{t.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-ink-soft">{t.text}</p>
                  <p className="mt-3 rounded-2xl bg-accent-soft px-4 py-3 text-sm">
                    <strong>Как отвечать:</strong> {t.how}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
