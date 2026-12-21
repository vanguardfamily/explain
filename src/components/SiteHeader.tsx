"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/wa";

export interface NavItem {
  id: string;
  label: string;
}

/* Липкая шапка. На страницах экзаменов — навигация по разделам. */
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
        (small ? "px-3 py-1.5 text-xs " : "px-3.5 py-2 text-sm ") +
        (active === n.id
          ? "bg-ink text-paper"
          : "text-ink-soft hover:bg-accent-soft hover:text-ink")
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
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl text-ink">
          Exam<span className="text-accent">Assist</span>
        </Link>
        {nav.length > 0 ? (
          <nav aria-label="Разделы" className="hidden lg:block">
            <ul className="flex gap-1">
              {nav.map((n) => (
                <li key={n.id}>{link(n)}</li>
              ))}
            </ul>
          </nav>
        ) : null}
        <a
          href={waLink("Здравствуйте! У меня вопрос по экзамену.")}
          target="_blank"
          rel="noreferrer"
          className="btn btn-green !px-4 !py-2 !text-sm"
        >
          WhatsApp
        </a>
      </div>
      {nav.length > 0 ? (
        <nav aria-label="Разделы" className="border-t border-line lg:hidden">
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
