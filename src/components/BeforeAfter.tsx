import { AFTER, BEFORE, EXAMS } from "@/content/guide";
import { StepLabel } from "./StepLabel";

/* Шаг 3 — что мы делаем до экзамена и что будет после. */
export function BeforeAfter({ examIds }: { examIds: string[] }) {
  const list = EXAMS.filter((e) => examIds.includes(e.id));
  return (
    <section id="prep" className="section-y scroll-mt-28 border-b-2 border-ink">
      <div className="container-x">
        <StepLabel n="03">Шаг 3</StepLabel>
        <h2 className="mt-3 text-[clamp(1.85rem,3.5vw,3rem)]">До и после экзамена</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <p className="label text-accent">Что мы делаем до экзамена</p>
            <ol className="mt-5 grid gap-5">
              {BEFORE.map((b, i) => (
                <li key={b} className="flex gap-4">
                  <span className="data flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm text-paper">
                    {i + 1}
                  </span>
                  <p className="pt-1.5">{b}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="card !bg-ink p-6 text-paper sm:p-8">
            <p className="label text-sun">После экзамена — результат и сертификат</p>
            {list.map((e) => (
              <div key={e.id} className="mt-5">
                {list.length > 1 ? <p className="font-display text-lg text-paper">{e.short}</p> : null}
                <ul className="mt-1 divide-y divide-paper/15">
                  {(AFTER[e.id] ?? []).map((a) => (
                    <li key={a.label} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="text-paper/80">{a.label}</span>
                      <span className="data text-right text-sm text-sun">{a.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-5 text-sm text-paper/70">
              Мы на связи до получения официального сертификата и поможем отправить баллы в университеты.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
