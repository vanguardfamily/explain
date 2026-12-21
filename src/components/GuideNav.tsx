"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/wa";

export const NAV = [
  { id: "exam", label: "Экзамен" },
  { id: "checklist", label: "Чеклист" },
  { id: "prep", label: "До и после" },
  { id: "speaking", label: "Speaking & Writing" },
  { id: "contact", label: "Контакты" },
];

/* Липкая шапка: логотип, навигация по разделам страницы, WhatsApp. */
export function GuideNav() {
  const [active, setActive] = useState<string>("");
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
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={
        "sticky top-0 z-40 border-b-2 transition-colors " +
        (scrolled
          ? "border-ink bg-paper/95 backdrop-blur-sm"
          : "border-transparent bg-paper")
      }
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-xl text-ink">
          Exam<span className="text-accent">Assist</span>
        </a>
        <nav aria-label="Разделы" className="hidden lg:block">
          <ul className="flex gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={
                    "rounded-full px-3.5 py-2 text-sm font-semibold transition-colors " +
                    (active === n.id
                      ? "bg-ink text-paper"
                      : "text-ink-soft hover:bg-accent-soft hover:text-ink")
                  }
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={waLink("Здравствуйте! У меня вопрос по экзамену.")}
          target="_blank"
          rel="noreferrer"
          className="btn btn-green !px-4 !py-2 !text-sm"
        >
          WhatsApp
        </a>
      </div>
      {/* mobile section nav */}
      <nav aria-label="Разделы" className="border-t border-line lg:hidden">
        <ul className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {NAV.map((n) => (
            <li key={n.id} className="shrink-0">
              <a
                href={`#${n.id}`}
                className={
                  "block rounded-full px-3 py-1.5 text-xs font-semibold " +
                  (active === n.id ? "bg-ink text-paper" : "text-ink-soft")
                }
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
