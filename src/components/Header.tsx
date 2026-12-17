"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDict } from "@/i18n/translations";
import { localPath } from "@/lib/i18n";
import { useLocale } from "@/lib/locale-context";
import { CTAButton } from "./CTA";

export function Header() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = getDict(locale);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { href: localPath(locale, "/exams"), label: t.common.navExams },
    { href: localPath(locale, "/about"), label: t.common.navAbout },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
      <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-[4.75rem]">
        <Link
          href={localPath(locale, "/")}
          className="font-display text-xl text-ink"
          aria-label={t.common.logoHome}
        >
          ExamAssist
        </Link>

        <nav
          aria-label={t.common.mainNav}
          className="hidden items-center gap-2 md:flex"
        >
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  "chip " +
                  (active ? "chip-green" : "")
                }
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <CTAButton className="hidden !px-5 !py-2.5 !text-sm sm:inline-flex">
            {t.common.ctaTake}
          </CTAButton>
          <button
            type="button"
            className="chip p-2 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.common.menuClose : t.common.menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              ) : (
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label={t.common.mobileNav}
          className="border-t-2 border-ink bg-paper md:hidden"
        >
          <div className="container-x flex flex-col items-start gap-3 py-5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="chip"
              >
                {item.label}
              </Link>
            ))}
            <CTAButton className="w-full">
              {t.common.ctaTake}
            </CTAButton>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
