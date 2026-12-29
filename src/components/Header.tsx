"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getT } from "@/i18n/ui";
import { LOCALES, localPath, localeNames, type Locale } from "@/lib/i18n";
import { waLink } from "@/lib/wa";
import { Icon } from "./Icon";

const TOOLS = [
  { href: "/registration", icon: "ticket", title: "Как записаться на онлайн-экзамен", text: "Пошагово для каждого теста" },
  { href: "/rules", icon: "shield", title: "Правила прокторинга", text: "Что надеть, что можно и нельзя" },
  { href: "/typing", icon: "keyboard", title: "Быстрая печать", text: "Бесплатный тренажёр для Writing" },
  { href: "/gift", icon: "down", title: "Книга в подарок", text: "Произношение, PDF на трёх языках" },
];

const CODES: Record<Locale, string> = { ru: "RU", kk: "KZ", en: "EN" };

export function Header({ locale, path }: { locale: Locale; path: string }) {
  const t = getT(locale);
  const [menu, setMenu] = useState<"" | "tools" | "lang">("");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setMenu("");
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu("");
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
        <Link href={localPath(locale, "/")} className="display text-lg sm:text-xl">
          Exam<span className="text-sun">Assist</span>
        </Link>
        <div className="flex items-center gap-0.5 sm:gap-3" ref={ref}>
          <div className="sm:relative">
            <button type="button" aria-expanded={menu === "tools"} onClick={() => setMenu(menu === "tools" ? "" : "tools")} className="flex min-h-11 items-center gap-1.5 rounded-xl px-1.5 font-semibold hover:bg-white/10 sm:px-3">
              {t("Инструменты")}
              <Icon name="chevron" size={18} className={"hidden transition-transform min-[380px]:block " + (menu === "tools" ? "rotate-180" : "")} />
            </button>
            {menu === "tools" ? (
              <div className="absolute inset-x-3 top-[4.25rem] rounded-2xl bg-white p-2 text-ink shadow-[0_18px_50px_rgba(13,30,5,.35)] sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96">
                {TOOLS.map((x) => (
                  <Link key={x.title} href={localPath(locale, x.href)} className="flex items-center gap-3.5 rounded-xl p-3 hover:bg-paper">
                    <span className="text-accent"><Icon name={x.icon} size={24} /></span>
                    <span>
                      <span className="block font-bold leading-snug">{t(x.title)}</span>
                      <span className="block text-sm leading-snug text-ink-soft">{t(x.text)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <div className="relative">
            <button type="button" aria-expanded={menu === "lang"} aria-label={localeNames[locale]} onClick={() => setMenu(menu === "lang" ? "" : "lang")} className="flex min-h-11 min-w-11 items-center justify-center rounded-xl px-2 font-bold text-sun hover:bg-white/10">
              {CODES[locale]}
            </button>
            {menu === "lang" ? (
              <div className="absolute right-0 top-full mt-2 w-44 rounded-2xl bg-white p-2 text-ink shadow-[0_18px_50px_rgba(13,30,5,.35)]">
                {LOCALES.map((l) => (
                  <a key={l} href={localPath(l, path)} hrefLang={l} lang={l} aria-current={l === locale ? "true" : undefined} className={"flex min-h-11 items-center justify-between rounded-xl px-3 font-bold hover:bg-paper " + (l === locale ? "text-accent" : "")}>
                    {localeNames[l]}
                    {l === locale ? <Icon name="check" size={18} /> : null}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <a href={waLink(t("Здравствуйте! У меня вопрос по экзамену."))} target="_blank" rel="noreferrer" aria-label={t("Написать в WhatsApp")} className="btn btn-sun !min-h-11 !px-3.5 !py-2 sm:!px-5">
            <Icon name="chat" /> <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
