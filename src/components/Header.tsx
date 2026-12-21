"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TYPING_URL } from "@/content/guide";
import { waLink } from "@/lib/wa";
import { Icon } from "./Icon";

const TOOLS = [
  { href: "/registration", icon: "ticket", title: "Как записаться на экзамен", text: "Пошагово для каждого теста" },
  { href: "/rules", icon: "shield", title: "Правила прокторинга", text: "Что надеть, что можно и нельзя" },
  { href: TYPING_URL, icon: "keyboard", title: "Тренажёр быстрой печати", text: "blindtyping.com, для Writing" },
  { href: "/gift", icon: "down", title: "Книга в подарок", text: "Speak Clear in 21 Days, PDF" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <header className="forest relative z-50">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <Link href="/" className="display text-lg sm:text-xl">
          Exam<span className="text-sun">Assist</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-3" ref={ref}>
          <div className="sm:relative">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-1.5 rounded-xl px-3 font-semibold hover:bg-white/10">
              Инструменты
              <Icon name="chevron" size={18} className={"transition-transform " + (open ? "rotate-180" : "")} />
            </button>
            {open ? (
              <div className="absolute inset-x-3 top-[4.25rem] rounded-2xl bg-white p-2 text-ink shadow-[0_18px_50px_rgba(13,30,5,.35)] sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96">
                {TOOLS.map((t) => (
                  <a key={t.title} href={t.href} {...(t.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="flex items-center gap-3.5 rounded-xl p-3 hover:bg-paper">
                    <span className="text-accent"><Icon name={t.icon} size={24} /></span>
                    <span>
                      <span className="block font-bold leading-snug">{t.title}</span>
                      <span className="block text-sm leading-snug text-ink-soft">{t.text}</span>
                    </span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <a href={waLink("Здравствуйте! У меня вопрос по экзамену.")} target="_blank" rel="noreferrer" aria-label="Написать в WhatsApp" className="btn btn-sun !min-h-11 !px-3.5 !py-2 sm:!px-5">
            <Icon name="chat" /> <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
