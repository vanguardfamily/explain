import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

/* Все тексты сайта. Меняйте здесь (ru и kk). */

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

const dictionaries: Record<Locale, Dictionary> = { ru, kk };

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function notFoundMetadata(locale: Locale): Metadata {
  return {
    title: getDict(locale).notFound,
    robots: { index: false, follow: false },
  };
}
