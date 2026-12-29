import { EN } from "./guide.en";
import { KK } from "./guide.kk";
import { artFor } from "./art";
import { getExams, type Exam } from "./guide";

const DICT: Record<string, Record<string, string>> = { kk: KK, en: EN };

/** Переводит все строки внутри объекта. */
export function tr<T>(locale: string, value: T): T {
  const dict = DICT[locale];
  if (!dict) return value;
  if (typeof value === "string") return (dict[value] ?? value) as T;
  if (Array.isArray(value)) return value.map((v) => tr(locale, v)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, tr(locale, v)])) as T;
  return value;
}

/* Рисунки подбираются по русскому тексту, поэтому до перевода. */
export type ExamView = Exam & { art: { allowed: string[]; banned: string[] } };
export const examViews = (locale: string, ids: string[]): ExamView[] =>
  getExams(ids).map((e) => ({ ...tr(locale, e), art: { allowed: e.allowed.map(artFor), banned: e.banned.map(artFor) } }));
