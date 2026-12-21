import Link from "next/link";
import { TYPING_URL } from "@/content/guide";

/* Полоса инструментов в начале страницы экзамена. */
export function QuickTools({ slug }: { slug: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Link
        href={`/${slug}/registration`}
        className="card card-glow group flex items-center gap-4 !bg-sun p-5"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl" aria-hidden="true">
          📝
        </span>
        <span className="flex-1">
          <span className="block font-semibold leading-snug">Не знаете, как зарегистрироваться и купить экзамен?</span>
          <span className="label mt-1 block">Пошаговый чеклист →</span>
        </span>
      </Link>
      <a
        href={TYPING_URL}
        target="_blank"
        rel="noreferrer"
        className="card card-glow group flex items-center gap-4 p-5"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl" aria-hidden="true">
          ⌨️
        </span>
        <span className="flex-1">
          <span className="block font-semibold leading-snug">Инструмент для быстрой печати</span>
          <span className="label mt-1 block text-ink-soft">blindtyping.com ↗</span>
        </span>
      </a>
      <Link href="/rules" className="card card-glow group flex items-center gap-4 p-5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl" aria-hidden="true">
          🛡️
        </span>
        <span className="flex-1">
          <span className="block font-semibold leading-snug">Правила прокторинга</span>
          <span className="label mt-1 block text-ink-soft">Что надеть и что нужно →</span>
        </span>
      </Link>
    </div>
  );
}
