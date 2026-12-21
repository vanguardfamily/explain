"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TYPING_URL } from "@/content/guide";
import { waLink } from "@/lib/wa";

export interface NavItem {
  id: string;
  label: string;
}

const TOOLS = [
  { href: TYPING_URL, external: true, icon: "⌨️", title: "Тренажёр быстрой печати", text: "blindtyping.com — важно для Writing" },
  { href: "/registration", external: false, icon: "📝", title: "Помощь с регистрацией", text: "Как зарегистрироваться и купить экзамен" },
  { href: "/rules", external: false, icon: "🛡️", title: "Правила прокторинга", text: "Что надеть, что нужно, как себя вести" },
];

function ToolsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3.5 py-2 text-sm font-semibold hover:bg-accent-soft"
      >
        🧰 <span className="hidden sm:inline">Инструменты</span>
        <span aria-hidden="true" className={"transition-transform " + (open ? "rotate-180" : "")}>▾</span>
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-3xl border-2 border-ink bg-paper p-2 shadow-[6px_6px_0_var(--ink)]">
          {TOOLS.map((t) => {
            const inner = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-lg" aria-hidden="true">
                  {t.icon}
                </span>
                <span>
                  <span className="block text-sm font-semibold">
                    {t.title}
                    {t.external ? " ↗" : ""}
                  </span>
                  <span className="block text-xs text-ink-soft">{t.text}</span>
                </span>
              </>
            );
            const cls = "flex items-center gap-3 rounded-2xl p-2.5 hover:bg-accent-soft";
            return t.external ? (
              <a key={t.title} href={t.href} target="_blank" rel="noreferrer" className={cls} onClick={() => setOpen(false)}>
                {inner}
              </a>
            ) : (
              <Link key={t.title} href={t.href} className={cls} onClick={() => setOpen(false)}>
                {inner}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

/* Липкая шапка: логотип, разделы страницы, инструменты, WhatsApp. */
export function SiteHeader({ nav = [] }: { nav?: NavItem[] }) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [nav]);

  const link = (n: NavItem, small = false) => (
    <a
      href={`#${n.id}`}
      className={
        "block rounded-full font-semibold transition-colors " +
        (small ? "px-3 py-1.5 text-xs " : "px-3 py-2 text-sm ") +
        (active === n.id ? "bg-ink text-paper" : "text-ink-soft hover:bg-accent-soft hover:text-ink")
      }
    >
      {n.label}
    </a>
  );

  return (
    <header
      className={
        "sticky top-0 z-40 border-b-2 transition-colors " +
        (scrolled ? "border-ink bg-paper/95 backdrop-blur-sm" : "border-transparent bg-paper")
      }
    >
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link href="/" className="font-display text-xl text-ink">
          Exam<span className="text-accent">Assist</span>
        </Link>
        {nav.length > 0 ? (
          <nav aria-label="Разделы" className="hidden xl:block">
            <ul className="flex gap-0.5">
              {nav.map((n) => (
                <li key={n.id}>{link(n)}</li>
              ))}
            </ul>
          </nav>
        ) : null}
        <div className="flex items-center gap-2">
          <ToolsMenu />
          <a
            href={waLink("Здравствуйте! У меня вопрос по экзамену.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-green !px-4 !py-2 !text-sm"
          >
            WhatsApp
          </a>
        </div>
      </div>
      {nav.length > 0 ? (
        <nav aria-label="Разделы" className="border-t border-line xl:hidden">
          <ul className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {nav.map((n) => (
              <li key={n.id} className="shrink-0">
                {link(n, true)}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
