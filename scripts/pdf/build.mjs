/*
 * Собирает все PDF в public/pdf из src/content/guide.ts.
 * Запуск: FONTS=<node_modules с @fontsource-variable/{unbounded,manrope} и @fontsource/noto-sans>
 *         node --experimental-strip-types scripts/pdf/build.mjs && python3 scripts/pdf/print.py
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import book from "./book.mjs";
import deck from "./deck.mjs";
const root = resolve(import.meta.dirname, "../..");
const g = await import(resolve(root, "src/content/guide.ts"));
const out = resolve(root, ".pdf-html");
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/${basename(g.BOOK_PDF, ".pdf")}.html`, book());
for (const page of g.PAGES)
  for (const e of g.getExams(page.exams))
    writeFileSync(`${out}/${basename(e.pdf, ".pdf")}.html`, deck(e, page, g, resolve(root, "public")));
