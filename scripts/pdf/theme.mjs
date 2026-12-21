/* Общие шрифты и цвета для PDF. FONTS указывает на папку node_modules с пакетами @fontsource. */
import { pathToFileURL } from "node:url";
const F = pathToFileURL(process.env.FONTS ?? "/home/claude/pdf/node_modules").href;
/* В Unbounded и Manrope нет казахских букв, поэтому у казахских PDF другие шрифты. */
const KK = `body{font-family:"Onest Variable","Noto Sans",sans-serif}
h1,h2,h3,.d{font-family:"Montserrat Variable",sans-serif;font-weight:900;letter-spacing:-.035em}
.brand{font-family:"Unbounded Variable",sans-serif;font-weight:750}
.steps{gap:12px 38px;margin-top:18px}.steps p{font-size:17.5px}`;
export const head = (css, lang = "ru") => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link rel="stylesheet" href="${F}/@fontsource-variable/unbounded/index.css">
<link rel="stylesheet" href="${F}/@fontsource-variable/manrope/index.css">
<link rel="stylesheet" href="${F}/@fontsource-variable/onest/index.css">
<link rel="stylesheet" href="${F}/@fontsource-variable/montserrat/index.css">
<link rel="stylesheet" href="${F}/@fontsource/noto-sans/400.css">
<link rel="stylesheet" href="${F}/@fontsource/noto-sans/600.css">
<style>
:root{--paper:#eaffd0;--deep:#dff8be;--ink:#0d0d0d;--soft:#42513b;--line:#afc899;--forest:#224f10;--night:#173d0b;--sun:#b0e454;--red:#b3261e}
*{box-sizing:border-box;margin:0;padding:0}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Manrope Variable","Noto Sans",sans-serif;color:var(--ink);font-weight:500}
h1,h2,h3,.d{font-family:"Unbounded Variable",sans-serif;font-weight:750;letter-spacing:-.03em;line-height:1.1;text-wrap:balance}
ul,ol{list-style:none}
a{color:inherit}
.page{position:relative;overflow:hidden;break-after:page}
.page:last-child{break-after:auto}
${css}${lang === "kk" ? KK : ""}</style></head><body>`;
