import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Block } from "@/components/Block";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { TypingTest } from "@/components/TypingTest";
import { TYPING_URL } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "Быстрая печать, ExamAssist" } };

const HOW = [
  ["Поставьте пальцы на базовый ряд", "Левая рука на A S D F, правая на J K L ;. На клавишах F и J есть выступы, их находят на ощупь."],
  ["Не смотрите на клавиатуру", "Первые дни будет медленнее, чем обычно. Так и должно быть."],
  ["Сначала точность, потом скорость", "Ошиблись, замедлитесь. Цель: 95% и выше."],
  ["Каждый день по 10 минут", "Короткие ежедневные занятия дают больше, чем час раз в неделю."],
];
const SITE = [
  ["Lessons", "Уроки по порядку: постановка пальцев, затем буквы и слова. Начните отсюда.", "/lessons"],
  ["Practice", "Режим без ошибок: слово с опечаткой придётся набрать снова.", "/practice"],
  ["Test", "Замер скорости. Проверяйте себя раз в неделю.", "/test"],
];

export default async function Typing({ params }: { params: Promise<{ locale: string }> }) {
  if (!isLocale((await params).locale)) notFound();
  return (
    <>
      <Header />
      <section className="forest">
        <div className="wrap grid gap-10 pb-16 pt-4 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
          <div>
            <Link href="/" className="flex min-h-11 w-fit items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> На главную</Link>
            <h1 className="mt-6 text-[clamp(1.75rem,3.6vw,2.8rem)]">Печатайте быстрее, чтобы успеть на экзамене</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/85">В Writing ответ набирают на клавиатуре, и время ограничено. Чем быстрее вы печатаете, тем больше минут остаётся на мысли и проверку.</p>
          </div>
          <div className="lg:pt-14"><TypingTest /></div>
        </div>
      </section>
      <Block title="Как тренироваться" text="Слепая печать: пальцы сами помнят, где буквы, а глаза смотрят на экран.">
        <ol className="border-t border-line">
          {HOW.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[2.75rem_1fr] border-b border-line py-5">
              <span className="display text-2xl text-accent">{i + 1}</span>
              <div><h3 className="text-lg">{t}</h3><p className="mt-1.5 leading-relaxed text-ink-soft">{d}</p></div>
            </li>
          ))}
        </ol>
      </Block>
      <Block tone="bg-paper-deep" title="Тренажёр blindtyping.com" text="Бесплатный сайт с уроками. Он на английском, поэтому объясняем, что где.">
        <ul className="grid gap-3">
          {SITE.map(([t, d, u]) => (
            <li key={t}>
              <a href={TYPING_URL + u} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl bg-white p-5 hover:text-accent sm:p-6">
                <span className="flex-1"><b className="block text-lg">{t}</b><span className="text-ink-soft">{d}</span></span>
                <Icon name="out" />
              </a>
            </li>
          ))}
        </ul>
      </Block>
      <Footer />
    </>
  );
}
