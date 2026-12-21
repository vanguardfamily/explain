import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { TYPING_URL } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "Быстрая печать, ExamAssist" } };

const WHY = [
  ["Зачем", "Успеете дописать Writing и проверить ошибки"],
  ["Как", "Откройте Lessons и идите по урокам"],
  ["Сколько", "10 минут в день, бесплатно"],
];

export default async function Typing({ params }: { params: Promise<{ locale: string }> }) {
  if (!isLocale((await params).locale)) notFound();
  return (
    <>
      <Header />
      <section className="forest">
        <div className="wrap pb-16 pt-4 sm:pb-24">
          <Link href="/" className="flex min-h-11 w-fit items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> На главную</Link>
          <h1 className="mt-6 text-[clamp(1.9rem,4.4vw,3.2rem)]">Печатайте быстрее</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/85">Тренажёр учит печатать на английском, не глядя на клавиатуру.</p>
          <a href={TYPING_URL} target="_blank" rel="noreferrer" className="group mt-10 block rounded-3xl bg-sun p-7 text-ink transition-colors hover:bg-[#c3f06c] sm:p-12">
            <span className="flex items-start justify-between gap-4">
              <Icon name="keyboard" size={56} />
              <Icon name="out" size={44} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
            <span className="display mt-10 block text-[clamp(1.7rem,7.4vw,5.6rem)] sm:mt-16">blindtyping.com</span>
            <span className="mt-4 block text-lg font-bold sm:text-xl">Открыть тренажёр</span>
          </a>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-10">
            {WHY.map(([t, d]) => (
              <div key={t}><dt className="display text-xl text-sun">{t}</dt><dd className="mt-2 text-lg leading-snug">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <Footer />
    </>
  );
}
