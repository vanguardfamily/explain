import { head } from "./theme.mjs";
import { readFileSync } from "node:fs";
const css = `
@page{size:1280px 720px;margin:0}
.page{width:1280px;height:720px;padding:56px 64px 60px;background:#fff}
h2{font-size:38px;margin-bottom:10px}
.sub{font-size:19px;color:var(--soft);max-width:1120px;line-height:1.45}
.foot{position:absolute;left:64px;right:64px;bottom:22px;display:flex;justify-content:space-between;font-size:15px;color:var(--soft)}
.forest{background:var(--forest);color:var(--paper)}
.forest .sub,.forest .foot{color:#cfe8b4}
.cover{display:grid;grid-template-columns:1fr 400px;gap:56px;align-items:center;background:var(--forest);color:var(--paper)}
.plate{display:inline-flex;height:62px;align-items:center;background:#fff;color:var(--ink);border-radius:16px;padding:0 20px;font-size:24px}
.plate img{height:32px;max-width:220px}
.onl{display:inline-block;margin-left:22px;font-size:22px;color:var(--sun);vertical-align:20px}
.cover h1{font-size:68px;margin:30px 0 20px}
.cover p{font-size:21px;line-height:1.5;color:#d9efc2}
.ticket{background:var(--sun);color:var(--ink);border-radius:26px;position:relative}
.ticket:before,.ticket:after{content:"";position:absolute;width:34px;height:34px;border-radius:50%;background:var(--forest);top:118px}
.ticket:before{left:-17px}.ticket:after{right:-17px}
.ticket .t{height:135px;padding:28px 32px;border-bottom:3px dashed rgba(13,13,13,.45)}
.ticket .t b{font-size:15px}.ticket .t span{display:block;font-size:25px;margin-top:6px}
.ticket dl{padding:20px 32px 26px}
.ticket dl div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;font-size:18px}
.ticket dd{font-weight:800;text-align:right}
.price{display:grid;grid-template-columns:1fr 1.15fr;gap:40px;margin-top:28px}
.bases{align-self:start;background:var(--paper);border-radius:24px;padding:26px 30px}
.bases div{display:flex;justify-content:space-between;align-items:baseline;padding:13px 0;font-size:20px}
.bases .d{font-size:36px;color:var(--forest)}
.addon{background:var(--forest);color:var(--paper);border-radius:22px;padding:20px 26px;display:grid;grid-template-columns:1fr auto;gap:4px 20px;margin-bottom:12px;align-items:center}
.addon b{font-size:23px}.addon p{font-size:18px;color:#d2e9ba;line-height:1.4}
.addon .d{font-size:36px;color:var(--sun);grid-row:1/3;grid-column:2}
.fees li{display:flex;justify-content:space-between;gap:24px;font-size:19px;padding:7px 0;border-bottom:1px solid var(--line)}
.fees b{white-space:nowrap}
.tip{position:absolute;left:64px;right:64px;bottom:62px;background:var(--sun);border-radius:18px;padding:16px 24px;font-size:19px;font-weight:700}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:20px 38px;margin-top:26px}
.steps li{border-top:3px solid var(--forest);padding-top:14px}
.steps .n{font-size:28px;color:var(--forest)}
.steps b{display:block;font-size:22px;margin:6px 0;line-height:1.25}
.steps p{font-size:18.5px;line-height:1.45;color:var(--soft)}
.press{display:inline-block;margin-top:8px;background:var(--ink);color:#fff;border-radius:99px;font-size:16px;font-weight:700;padding:5px 14px}
.apps{display:grid;gap:22px;margin-top:28px}
.apps>div{background:var(--paper);border-radius:24px;padding:26px}
.apps h3{font-size:21px;line-height:1.2;min-height:50px}
.apps .w{display:inline-block;background:var(--sun);border-radius:10px;padding:5px 11px;font-size:15px;font-weight:700;margin:10px 0;line-height:1.3}
.apps p{font-size:18px;line-height:1.45;margin-bottom:10px}
.apps li{font-size:18px;line-height:1.35;padding:6px 0 7px 26px;position:relative}
.apps li:before{content:attr(data-n);position:absolute;left:0;font-weight:800;color:var(--forest)}
.tasks{display:grid;gap:18px 36px;margin-top:28px}
.tasks li{border-top:3px solid var(--forest);padding-top:14px}
.tasks b{font-size:23px;display:block}.tasks small{font-size:17px;color:var(--forest);font-weight:700}
.tasks p{font-size:18.5px;line-height:1.45;margin-top:6px}
.how{background:var(--paper);border-radius:12px;padding:10px 14px}
.checks{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:34px}
.checks>div{background:#fff;color:var(--ink);border-radius:24px;padding:28px}
.checks h3{font-size:23px;margin-bottom:12px}
.checks li{position:relative;padding:15px 0 15px 40px;font-size:21px;line-height:1.4}
.checks li:before{content:"";position:absolute;left:0;top:18px;width:22px;height:22px;border:2.5px solid var(--forest);border-radius:7px}
.rules{padding:0;display:grid;grid-template-columns:1fr 1fr}
.rules>div:not(.foot){padding:56px 64px}
.rules li{font-size:24px;line-height:1.35;padding:12px 0;display:flex;align-items:center;gap:26px}
.rules svg{width:74px;height:74px;flex:none;overflow:visible}.rules path{fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.rules path.f{fill:var(--sun);stroke:none;transform:translate(3px,3px)}.rules .y path.f{fill:#fff}
.rules .y{background:var(--sun)}
.help{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:36px}
.help>div{border-radius:24px;padding:28px;background:var(--paper)}
.help>div:nth-child(2){background:var(--sun)}
.help h3{font-size:27px;margin-bottom:12px}
.help li{font-size:23px;line-height:1.45;padding:9px 0}
.last{display:grid;grid-template-columns:1.2fr 1fr;gap:56px;margin-top:26px}
.last li{font-size:20px;padding:11px 0;border-bottom:1px solid #4a7436;line-height:1.35}
.last a{text-decoration:none}.last .u{color:var(--sun);font-size:15px;display:block}
.last h3{font-size:22px;color:var(--sun);margin-bottom:8px}
.cta{display:inline-block;margin-top:22px;background:var(--sun);color:var(--ink);padding:16px 26px;border-radius:99px;font-weight:800;font-size:19px}
`;
const money = (p, v) => (p.currency === "$" ? `$${v}` : `${v} ¥`);
export default function deck(e, page, { SUPPORT, PRICES_CHECKED, CONTACTS, INDEPENDENT, ART, scheme }, pub, lang, t) {
  const logo = page.logos.find((l) => l.src) && page.exams.length === 1 ? page.logos[0] : null;
  const img = logo ? `<img src="data:image/${logo.src.endsWith("svg") ? "svg+xml" : "png"};base64,${readFileSync(pub + logo.src).toString("base64")}">` : `<span class="d">${e.short}</span>`;
  let n = 1;
  const foot = () => `<div class="foot"><span>ExamAssist, ${t("Гид по {x}", { x: e.short }).replace(/^Г/, "г")}</span><span>${++n}</span></div>`;
  const p = e.pricing;
  const li = (a) => a.map((x) => `<li>${x}</li>`).join("");
  const pic = (n) => `<svg viewBox="0 0 64 64">${ART[n].f.map((d) => `<path class="f" d="${d}"/>`).join("")}${[...ART[n].s, ...(ART[n].m ?? [])].map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const rules = (a, art) => a.map((x, i) => `<li>${pic(art[i])}<span>${x}</span></li>`).join("");
  const s = [];
  s.push(`<section class="page cover"><div><span class="plate">${img}</span><b class="onl">${t("Онлайн-экзамен")}</b><h1>${e.name}</h1><p>${e.lead}</p></div>
  <div class="ticket"><div class="t"><b>ExamAssist</b><span class="d">${t("Главное за минуту")}</span></div><dl>${e.facts.map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join("")}</dl></div></section>`);
  s.push(`<section class="page"><h2>${t("Как записаться на онлайн-экзамен")}</h2><p class="sub">${t("Подготовьте")}: ${e.registration.prepare.map((x) => x[0].toLowerCase() + x.slice(1)).join("; ")}.</p>
  <ol class="steps">${e.registration.steps.map((x, i) => `<li><span class="n d">${i + 1}</span><b>${x.title}</b><p>${x.text}</p>${x.press ? `<span class="press">${x.press}</span>` : ""}</li>`).join("")}</ol>${foot()}</section>`);
  s.push(`<section class="page"><h2>${t("Что установить и проверить заранее")}</h2><p class="sub">${t("Не оставляйте это на день экзамена: на загрузку и проверку уходит время.")}</p>
  <div class="apps" style="grid-template-columns:repeat(${e.apps.length},1fr)">${e.apps.map((a) => `<div><h3>${a.name}</h3><span class="w">${a.when}</span><p>${a.what}</p><ol>${a.steps.map((x, i) => `<li data-n="${i + 1}">${x}</li>`).join("")}</ol></div>`).join("")}</div>${foot()}</section>`);
  if (e.id === "csca") s.push(`<section class="page"><h2>${t("Куда поставить второй телефон")}</h2><div style="width:825px;margin:4px auto 0">${scheme}</div>${foot()}</section>`);
  s.push(`<section class="page"><h2>${e.tasksTitle}: ${t("что будет и как отвечать")}</h2>
  <ul class="tasks" style="grid-template-columns:repeat(${e.tasks.length === 4 ? 2 : 3},1fr)">${e.tasks.map((t) => `<li><b>${t.title}</b><small>${[t.group, t.meta].filter(Boolean).join(", ")}</small><p>${t.text}</p><p class="how">${t.how}</p></li>`).join("")}</ul>${foot()}</section>`);
  s.push(`<section class="page forest"><h2>${t("Чеклист")}</h2><p class="sub">${t("Распечатайте страницу и отмечайте готовое.")}</p><div class="checks">${e.checklist.map((c) => `<div><h3>${c.when}</h3><ul>${li(c.items)}</ul></div>`).join("")}</div>${foot()}</section>`);
  s.push(`<section class="page rules"><div class="y"><h2>${t("Можно")}</h2><ul>${rules(e.allowed, e.art.allowed)}</ul></div><div><h2>${t("Нельзя")}</h2><ul>${rules(e.banned, e.art.banned)}</ul></div>${foot()}</section>`);
  s.push(`<section class="page"><h2>${t("Как вас сопровождает ExamAssist")}</h2><p class="sub">${t("Помогаем до экзамена и после него.")}</p><div class="help">${SUPPORT.map((x) => `<div><h3>${x.title}</h3><ul>${li(x.items)}</ul></div>`).join("")}</div>${foot()}</section>`);
  s.push(`<section class="page"><h2>${t("Справочно: сколько берёт организатор")}</h2><p class="sub">${t("Вы платите сами на официальном сайте, не нам. Проверено")}: ${PRICES_CHECKED}, ${t("точную сумму покажут при оплате")}.</p>
  <div class="price"><div class="bases">${p.bases.map((b) => `<div><span>${b.label}</span><span class="d">${money(p, b.price)}</span></div>`).join("")}</div>
  <div>${p.options.map((o) => `<div class="addon"><b>${o.label}</b><p>${o.note}</p><span class="d">+${money(p, o.add)}</span></div>`).join("")}<ul class="fees">${p.fees.map((f) => `<li><span>${f.label}</span><b>${f.value}</b></li>`).join("")}</ul></div></div><div class="tip">${p.tip}</div>${foot()}</section>`);
  s.push(`<section class="page forest"><h2>${t("Видео, материалы и контакты")}</h2><div class="last"><ul>${e.videos.map((v) => `<li><a href="https://youtu.be/${v.id}">${v.title}<span class="u">youtu.be/${v.id}</span></a></li>`).join("")}</ul>
  <div><h3>${t("После экзамена")}</h3><ul>${li(e.after)}</ul><a class="cta" href="https://wa.me/77477732345">WhatsApp +7 747 773 2345</a><br><a class="cta" style="margin-top:10px" href="${CONTACTS.telegram}">Telegram @${CONTACTS.telegram.split("/").pop()}</a><p style="margin-top:16px;font-size:17px">${CONTACTS.websiteLabel}, ${t("официальный сайт экзамена")}: ${e.siteLabel}</p><p style="margin-top:10px;font-size:15px;color:#cfe8b4;line-height:1.4">${INDEPENDENT}</p></div></div>${foot()}</section>`);
  return head(css, lang) + s.join("") + "</body></html>";
}
