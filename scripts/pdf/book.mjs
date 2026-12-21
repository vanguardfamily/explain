import { head } from "./theme.mjs";
import { T } from "./book-text.mjs";
const css = `
@page{size:210mm 297mm;margin:0}
.page{width:210mm;height:297mm;padding:15mm 16mm 14mm;background:#fff}
.ipa{font-family:"Noto Sans";font-weight:600;color:var(--forest);white-space:nowrap}
.cover{background:var(--forest);color:var(--paper);padding:18mm}
.cover h1{font-size:27mm;line-height:.95;margin-top:22mm;letter-spacing:-.05em}
.cover h1 b{color:var(--sun);font-weight:inherit;display:block}
.cover p{font-size:6mm;margin-top:10mm;max-width:120mm;line-height:1.4}
.wave{position:absolute;left:0;right:0;bottom:40mm;height:46mm;display:flex;align-items:center;gap:2.1mm;padding:0 18mm}
.wave i{flex:1;background:var(--sun);border-radius:9mm}
.brand{position:absolute;left:18mm;bottom:17mm;font-size:6mm}
.brand b{color:var(--sun);font-weight:inherit}
.for{position:absolute;right:18mm;bottom:17mm;font-size:3.7mm}
h2{font-size:8.6mm;margin-bottom:3.4mm}
h3{font-size:4.5mm;margin-bottom:1.8mm}
p,li,td{font-size:4.1mm;line-height:1.5}
.intro{max-width:150mm;color:var(--soft);font-size:4.5mm}
.foot{position:absolute;left:16mm;right:16mm;bottom:8mm;display:flex;justify-content:space-between;font-size:3mm;color:var(--soft)}
.clear{margin-top:7mm;border-top:.6mm solid var(--forest)}
.clear li{display:grid;grid-template-columns:15mm 34mm 1fr;align-items:center;padding:3mm 0;border-bottom:.25mm solid var(--line)}
.clear .l{font-size:9.5mm;color:var(--forest)}
.clear b{font-size:4.5mm;line-height:1.25}.clear b small{display:block;font-size:3.7mm;font-weight:600;color:var(--forest)}
.box{background:var(--paper);border-radius:5mm;padding:6mm 7mm;margin-top:7mm}
.dark{background:var(--forest);color:var(--paper)}
.dark h3{color:var(--sun)}
.read{font-size:4.6mm;line-height:1.6;margin:2.5mm 0;font-weight:600}
.score{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3mm;margin-top:4mm}
.score div{background:#fff;border-radius:3mm;padding:3mm;font-size:3.3mm;line-height:1.35}
.score b{display:block;font-size:3.6mm;margin-bottom:.8mm}
.score span{display:flex;gap:1.6mm;margin-top:2.2mm}
.score i{width:5.4mm;height:5.4mm;border:.35mm solid var(--forest);border-radius:50%;font:600 2.9mm/4.7mm "Manrope Variable";text-align:center;color:var(--forest)}
table{width:100%;border-collapse:collapse;margin-top:4mm}
th{text-align:left;font-size:3.4mm;padding:2.4mm 3mm;background:var(--forest);color:var(--paper);font-weight:700}
th:first-child{border-radius:3mm 0 0 3mm}th:last-child{border-radius:0 3mm 3mm 0}
td{padding:2mm 3mm;border-bottom:.25mm solid var(--line);vertical-align:top;font-size:3.85mm;line-height:1.42}
td:first-child{width:27mm;font-size:4.2mm}td:nth-child(2){width:36mm}td:last-child{width:44mm;font-weight:700}
.two{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:6mm}
.two>div{border-top:.6mm solid var(--forest);padding-top:3.5mm}
.demo{font-size:5.2mm;line-height:1.75;font-weight:500}
.demo b{background:var(--sun);border-radius:1.4mm;padding:.2mm 1.2mm;font-weight:800}
.demo em{color:var(--forest);font-style:normal;font-weight:800;padding:0 .8mm}
.ex{font-weight:700}
.two li{padding:1mm 0}
.plan{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4mm;margin-top:5mm}
.plan>div{display:flex;flex-direction:column;background:var(--paper);border-radius:5mm;padding:5mm}
.plan p{font-size:3.85mm;margin-bottom:1.6mm}
.days{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.6mm;margin-top:auto;padding-top:2mm}
.days i{padding:1mm 0;border:.35mm solid var(--forest);border-radius:1.6mm;font-style:normal;font-weight:700;font-size:3.2mm;line-height:1.4;text-align:center;color:var(--forest);background:#fff}
.drills{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm;margin-top:3mm}
.drills li{padding:2.6mm 0;border-bottom:.25mm solid var(--line)}
.drills b{display:block;font-size:3.9mm}
.warm{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6mm}
.warm p{font-size:3.9mm}
.warm b{display:block;color:var(--sun);font-size:4mm;margin-bottom:.8mm}
`;

const wave = Array.from({ length: 34 }, (_, i) => `<i style="height:${Math.round(12 + 88 * Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.17)))}%"></i>`).join("");
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
/* В Unbounded и Manrope нет казахских букв, поэтому у казахской версии другие шрифты. */
const KK = `body{font-family:"Onest Variable",sans-serif}
h1,h2,h3,.d{font-family:"Montserrat Variable",sans-serif;font-weight:900;letter-spacing:-.035em}
.brand{font-family:"Unbounded Variable",sans-serif;font-weight:750}`;
/* В тексте: *слово* жирным, /…/ транскрипция через [[…]]. */
const f = (x) => x.replace(/\*(.+?)\*/g, '<span class="ex">$1</span>').replace(/\[\[(.+?)\]\]/g, '<span class="ipa">/$1/</span>');

export default (lang) => {
  const t = T[lang];
  const foot = (n) => `<div class="foot"><span>${t.title} ${t.title2}</span><span>ExamAssist</span><span>${n}</span></div>`;
  const html = `
<section class="page cover"><h1>${t.title}<b>${t.title2}</b></h1><p>${t.sub}</p>
<div class="wave">${wave}</div><div class="brand d">Exam<b>Assist</b></div><div class="for">${t.for}</div></section>

<section class="page"><h2>${t.p1.h}</h2><p class="intro">${t.p1.intro}</p>
<ol class="clear">${t.p1.clear.map(([w, n, d]) => `<li><span class="l d">${w[0]}</span><b>${w}<small>${n}</small></b><p>${d}</p></li>`).join("")}</ol>
<div class="box"><h3>${t.p1.day0}</h3><p>${t.p1.day0text}</p>
<p class="read">This weekend I'm planning to visit three small villages with my brother. We'll leave very early, have breakfast on the road, and walk through the woods before it gets warm. I think the weather will be good, but I've packed a thick jacket, just in case.</p>
<div class="score">${t.p1.score.map(([b, x]) => `<div><b>${b}</b>${x}<span><i>0</i><i>1</i><i>2</i></span></div>`).join("")}</div><p style="margin-top:4mm">${t.p1.after}</p></div>${foot(2)}</section>

<section class="page"><h2>${t.p2.h}</h2><p class="intro">${t.p2.intro}</p>
<table><tr>${t.p2.th.map((x) => `<th>${x}</th>`).join("")}</tr>${t.p2.rows.map((r) => `<tr><td><span class="ipa">${r[0]}</span></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</table>
<div class="box dark"><h3>${t.p2.test}</h3><p>${t.p2.testText}</p></div>${foot(3)}</section>

<section class="page"><h2>${t.p3.h}</h2><p class="intro">${t.p3.intro}</p>
<div class="box"><p class="demo">I've <b>lived</b> in Astana <em>/</em> for about <b>five</b> years <em>/</em> and what I <b>like</b> most <em>/</em> is how <b>fast</b> it's changing.</p><p style="margin-top:2.5mm">${t.p3.legend}</p></div>
<div class="two">${t.p3.blocks.map(([h, l]) => `<div><h3>${h}</h3>${ul(l)}</div>`).join("")}</div>
<div class="box dark"><h3>${t.p3.stress}</h3><p>${t.p3.stressText}</p></div>${foot(4)}</section>

<section class="page"><h2>${t.p4.h}</h2><p class="intro">${t.p4.intro}</p>
<div class="plan">${t.p4.weeks.map(([h, l]) => `<div><h3>${h}</h3>${l.map((x) => `<p>${x}</p>`).join("")}<div class="days">${t.p4.parts.map((x) => `<i>${x}</i>`).join("")}</div></div>`).join("")}</div>
<h3 style="margin-top:7mm">${t.p4.drillsTitle}</h3><ul class="drills">${t.p4.drills.map(([b, x]) => `<li><b>${b}</b><p>${x}</p></li>`).join("")}</ul>
<div class="box dark"><h3>${t.p4.warm}</h3><div class="warm">${t.p4.min.map(([b, x]) => `<p><b>${b}</b>${x}</p>`).join("")}</div></div>${foot(5)}</section>`;
  return head(css + (lang === "kk" ? KK : "")) + f(html) + "</body></html>";
};
