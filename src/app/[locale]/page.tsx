import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamGuide } from "@/components/ExamGuide";
import { GuideNav } from "@/components/GuideNav";
import {
  AFTER,
  APPS,
  BEFORE,
  CONNECTORS,
  DET_AI,
  DET_TASKS,
  PRONUNCIATION,
  STATS,
  TIPS,
  TOEFL_TASKS,
  TYPING_URL,
} from "@/content/guide";
import { isLocale } from "@/lib/i18n";
import { waDisplay, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: { absolute: "ExamAssist — ваш гид после брони" },
};

interface Props {
  params: Promise<{ locale: string }>;
}

function StepLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-2 text-accent">
      <span className="rounded-full bg-ink px-2 py-0.5 text-paper">{n}</span>
      {children}
    </p>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl sm:text-2xl">{children}</h3>;
}

export default async function GuidePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div id="top">
      <GuideNav />

      {/* HERO */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/50 blur-3xl"
        />
        <div className="container-x relative py-[clamp(3.5rem,8vw,6.5rem)]">
          <p className="chip chip-green !py-1.5 !text-sm">✅ Бронь подтверждена</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.35rem,6vw,4.75rem)] leading-[1.04]">
            Всё готово. Ваш путь к <span className="marker">сертификату</span> начинается.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            Это ваш личный гид — изучите всё до дня экзамена. Мы рядом на каждом шаге подготовки.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#exam" className="btn btn-green">
              Начать с шага 1 ↓
            </a>
            <a
              href={waLink("Здравствуйте! Я оплатил(а) бронь.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn-white"
            >
              Написать в WhatsApp
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={
                  "card flex flex-col-reverse p-5 " +
                  (i === 0 ? "!bg-sun " : "") +
                  (i % 2 === 1 ? "lg:translate-y-3" : "")
                }
              >
                <dt className="mt-1 text-sm text-ink-soft">{s.label}</dt>
                <dd className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* STEPS 1–2 */}
      <ExamGuide />

      {/* STEP 3 — BEFORE / AFTER */}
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
              <ul className="mt-5 divide-y divide-paper/15">
                {AFTER.map((a) => (
                  <li key={a.exam} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="font-semibold">{a.exam}</span>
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

      {/* STEP 4 — SPEAKING & WRITING */}
      <section id="speaking" className="section-y scroll-mt-28 border-b-2 border-ink tint-gray">
        <div className="container-x">
          <StepLabel n="04">Шаг 4</StepLabel>
          <h2 className="mt-3 text-[clamp(1.85rem,3.5vw,3rem)]">Speaking &amp; Writing — полное руководство</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Для Duolingo и TOEFL. Изучите весь материал до дня экзамена — советы по произношению и речи работают для обоих тестов.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {[
              ["#sw-scoring", "Как оценивают"],
              ["#sw-det", "Задания Duolingo"],
              ["#sw-toefl", "Задания TOEFL"],
              ["#sw-pron", "Произношение"],
              ["#sw-links", "Слова-связки"],
              ["#sw-tips", "15 лайфхаков"],
              ["#sw-apps", "Приложения"],
            ].map(([href, label]) => (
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
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <div className="card p-6">
                <p className="label text-accent">Duolingo Speaking</p>
                <p className="mt-3 text-sm text-ink-soft">
                  Оценивает <strong className="text-ink">искусственный интеллект</strong>, а не человек. Алгоритм смотрит на:
                </p>
                <ul className="mt-4 grid gap-2.5">
                  {DET_AI.map((d) => (
                    <li key={d.title} className="flex items-center gap-3 rounded-2xl bg-paper-deep p-3">
                      <span className="text-xl" aria-hidden="true">{d.icon}</span>
                      <span>
                        <span className="block text-sm font-semibold">{d.title}</span>
                        <span className="block text-xs text-ink-soft">{d.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <p className="label text-accent">TOEFL Speaking &amp; Writing</p>
                <p className="mt-3 text-sm text-ink-soft">С 2026 года баллы выставляются по шкале 1–6. В речи оцениваются:</p>
                <ul className="mt-4 grid gap-2.5">
                  {[
                    ["Произношение и темп", "Чёткие звуки, ровный темп, естественная интонация."],
                    ["Язык", "Грамматика и словарный запас — точность важнее сложности."],
                    ["Содержание", "Ответ по теме, логичный и полный."],
                  ].map(([t, d]) => (
                    <li key={t} className="rounded-2xl bg-paper-deep p-3">
                      <span className="block text-sm font-semibold">{t}</span>
                      <span className="block text-xs text-ink-soft">{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-2xl border-2 border-ink bg-sun/40 p-3 text-xs">
                  💡 Хорошее произношение с простой грамматикой обычно оценивается выше, чем идеальная грамматика с неразборчивой речью.
                </p>
              </div>
            </div>
          </div>

          {/* DET tasks */}
          <div id="sw-det" className="mt-14 scroll-mt-32">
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
          </div>

          {/* TOEFL tasks */}
          <div id="sw-toefl" className="mt-14 scroll-mt-32">
            <SubHeading>🔵 Новые задания TOEFL 2026</SubHeading>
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

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-28 bg-sun">
        <div className="container-x flex flex-col items-start gap-8 py-[clamp(3.5rem,8vw,6rem)] md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-[clamp(1.85rem,3.5vw,3.25rem)]">Остались вопросы?</h2>
            <p className="mt-3 max-w-md text-ink/75">Мы на связи. Пишите в WhatsApp — отвечаем быстро.</p>
          </div>
          <a
            href={waLink("Здравствуйте! У меня вопрос по экзамену.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ink"
          >
            💬 WhatsApp {waDisplay()}
          </a>
        </div>
      </section>

      <footer className="border-t-2 border-ink bg-ink py-8 text-paper">
        <div className="container-x flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display">
            Exam<span className="text-sun">Assist</span>
          </p>
          <p className="text-paper/60">Duolingo · TOEFL · GMAT · GRE · CSCA · © {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
