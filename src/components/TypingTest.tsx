"use client";

import { useEffect, useRef, useState } from "react";

const TEXTS = [
  "Many students believe that online classes are easier than traditional ones, but this is not always true. Studying at home requires strong discipline, because nobody reminds you about deadlines. In my opinion, the best option is a mix of both formats. Students can watch lectures at home and use classroom time for questions, projects and discussions with other people.",
  "I am writing to ask about the biology course that starts next month. I would like to know whether there are any places left and how often the group meets. I work on weekday mornings, so evening classes would suit me best. Could you also tell me which books I should buy before the first lesson? Thank you for your help. I look forward to your reply.",
  "The picture shows a busy street market on a sunny day. In the foreground, a woman is choosing fresh vegetables while the seller is weighing some tomatoes. Behind them, several people are walking between the stalls with heavy bags. It seems that the market is popular with local families, because there are many children in the background.",
];
const TIME = 60;

/* Минутный замер скорости. Текст похож на задания Writing. */
export function TypingTest() {
  const [n, setN] = useState(0);
  const [typed, setTyped] = useState("");
  const [left, setLeft] = useState(TIME);
  const [run, setRun] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const text = TEXTS[n];
  const over = left === 0 || typed.length >= text.length;

  useEffect(() => {
    if (!run || over) return;
    const t = setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [run, over, left]);

  const right = [...typed].filter((c, i) => c === text[i]).length;
  const spent = Math.max(1, TIME - left);
  const wpm = typed ? Math.round(right / 5 / (spent / 60)) : 0;
  const acc = typed ? Math.round((right / typed.length) * 100) : 100;
  const cur = Math.max(0, text.lastIndexOf(" ", typed.length - 90));

  const again = () => {
    setN((v) => (v + 1) % TEXTS.length);
    setTyped("");
    setLeft(TIME);
    setRun(false);
    input.current?.focus();
  };

  return (
    <div className="rounded-2xl bg-white p-5 text-ink sm:p-8">
      <dl className="flex gap-8 sm:gap-12">
        {[["Осталось", `${left} с`], ["Слов в минуту", run && spent < 4 && !over ? "…" : wpm], ["Точность", `${acc}%`]].map(([t, v]) => (
          <div key={t} className="flex flex-col-reverse">
            <dt className="text-sm text-ink-soft">{t}</dt>
            <dd className="display text-2xl text-accent sm:text-3xl">{v}</dd>
          </div>
        ))}
      </dl>
      {over ? (
        <div className="mt-6" role="status">
          <p className="text-xl font-bold leading-snug">
            {wpm < 25 ? "Пока медленно: в Writing времени не хватит. Начните с уроков ниже." : wpm < 40 ? "Нормально, но запас мал. Дойдите до 40 слов в минуту." : "Отлично, скорости для Writing достаточно."}
          </p>
          {acc < 95 ? <p className="mt-2 text-ink-soft">Точность ниже 95%. Печатайте чуть медленнее, но без ошибок: скорость придёт сама.</p> : null}
          <button type="button" onClick={again} className="btn btn-forest mt-5">Ещё раз</button>
        </div>
      ) : (
        <div className="relative mt-6 rounded-xl bg-paper p-5 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent">
          <p aria-hidden="true" className="h-[8.4rem] overflow-hidden text-xl leading-[2.1rem]">
            {[...text].slice(cur).map((c, k) => {
              const i = k + cur;
              const cls = i < typed.length ? (typed[i] === c ? "text-accent/50" : "bg-danger/20 text-danger") : i === typed.length ? "bg-sun" : "";
              return <span key={i} className={cls}>{c}</span>;
            })}
          </p>
          <textarea
            ref={input}
            value={typed}
            onChange={(e) => { if (!run) setRun(true); setTyped(e.target.value.replace(/[’‘]/g, "'").slice(0, text.length)); }}
            onPaste={(e) => e.preventDefault()}
            aria-label={"Печатайте этот текст: " + text}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            className="absolute inset-0 h-full w-full cursor-text resize-none text-base opacity-0"
          />
        </div>
      )}
      {!run ? <p className="mt-4 font-semibold">Нажмите на текст, включите английскую раскладку и печатайте. Время пойдёт с первой буквы.</p> : null}
    </div>
  );
}
