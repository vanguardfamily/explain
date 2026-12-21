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
const out = resolve(root, ".pdf-html");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const b of g.BOOKS) writeFileSync(`${out}/${basename(b.pdf, ".pdf")}.html`, book(b.lang));
for (const page of g.PAGES)
  for (const e of g.getExams(page.exams))
    writeFileSync(`${out}/${basename(e.pdf, ".pdf")}.html`, deck(e, page, { ...g, ...art }, resolve(root, "public")));
