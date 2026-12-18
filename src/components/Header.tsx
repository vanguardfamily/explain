"use client";

import { useEffect, useState } from "react";
import { getDict } from "@/i18n/translations";
import { useLocale } from "@/lib/locale-context";
import { CTAButton } from "./CTA";

/* Шапка без переходов: только логотип (не ссылка) и кнопка WhatsApp. */
export function Header() {
  const locale = useLocale();
  const t = getDict(locale);
  const [scrolled, setScrolled] = useState(false);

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
        <span className="font-display text-xl text-ink">ExamAssist</span>
        <CTAButton className="!px-4 !py-2 !text-xs sm:!px-5 sm:!py-2.5 sm:!text-sm">
          {t.common.ctaWrite}
        </CTAButton>
      </div>
    </header>
  );
}
