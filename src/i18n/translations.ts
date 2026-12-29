import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

/* Все тексты сайта. Меняйте здесь (ru, kk, en). */

export interface Dictionary {
  title: string;
  h1: string;
  notFound: string;
}

const ru: Dictionary = {
  title: "Ваша бронь внесена — ExamAssist",
  h1: "Ваша бронь внесена",
  notFound: "Страница не найдена",
};

const kk: Dictionary = {
  title: "Брондауыңыз енгізілді — ExamAssist",
  h1: "Брондауыңыз енгізілді",
  notFound: "Бет табылмады",
};

const en: Dictionary = {
  title: "Your booking is confirmed — ExamAssist",
  h1: "Your booking is confirmed",
  notFound: "Page not found",
};

const dictionaries: Record<Locale, Dictionary> = { ru, kk, en };

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function notFoundMetadata(locale: Locale): Metadata {
  return {
    title: getDict(locale).notFound,
    robots: { index: false, follow: false },
  };
}
