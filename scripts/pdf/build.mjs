/*
 * Собирает все PDF в public/pdf из src/content/guide.ts.
 * Запуск: FONTS=<node_modules с @fontsource-variable/{unbounded,manrope,onest,montserrat} и @fontsource/noto-sans>
 *         node --experimental-strip-types scripts/pdf/build.mjs && python3 scripts/pdf/print.py
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import book from "./book.mjs";
import deck from "./deck.mjs";
const root = resolve(import.meta.dirname, "../..");
const g = await import(resolve(root, "src/content/guide.ts"));
const art = await import(resolve(root, "src/content/art.ts"));
const { SCHEME, cameraScheme } = await import(resolve(root, "src/content/scheme.ts"));
const out = resolve(root, ".pdf-html");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const b of g.BOOKS) writeFileSync(`${out}/${basename(b.pdf, ".pdf")}.html`, book(b.lang));
const load = (p) => import(resolve(root, p));
const [{ KK }, { EN }, { UI_KK, UI_EN }] = await Promise.all([load("src/content/guide.kk.ts"), load("src/content/guide.en.ts"), load("src/i18n/ui.ts")]);
const DICT = { kk: KK, en: EN };
const UI = { kk: UI_KK, en: UI_EN };
const tr = (lang, v) =>
  !DICT[lang] ? v : typeof v === "string" ? (DICT[lang][v] ?? v) : Array.isArray(v) ? v.map((x) => tr(lang, x)) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tr(lang, x)])) : v;
for (const lang of ["ru", "kk", "en"]) {
  const t = (s, vars = {}) => Object.entries(vars).reduce((a, [k, v]) => a.replace(`{${k}}`, v), UI[lang]?.[s] ?? s);
  const texts = { ...tr(lang, { SUPPORT: g.SUPPORT, PRICES_CHECKED: g.PRICES_CHECKED, INDEPENDENT: g.INDEPENDENT }), CONTACTS: g.CONTACTS, scheme: cameraScheme(SCHEME[lang]), ART: art.ART };
  for (const page of g.PAGES)
    for (const e of g.getExams(page.exams)) {
      const view = { ...tr(lang, e), art: { allowed: e.allowed.map(art.artFor), banned: e.banned.map(art.artFor) } };
      writeFileSync(`${out}/${basename(g.deckPdf(e.pdf, lang), ".pdf")}.html`, deck(view, page, texts, resolve(root, "public"), lang, t));
    }
}
