/*
 * Схема второй камеры для CSCA: человек, стол и телефон на штативе сзади под 45°.
 * Одна и та же картинка идёт на сайт и в PDF. Координаты в метрах, рисуется в изометрии.
 */
export interface SchemeLabels { main: string; second: string; distance: string; height: string; alt: string }

const S = 176;
const p = (x: number, y: number, z = 0): [number, number] => [392 + (x - y) * 0.866 * S, 318 + (x + y) * 0.5 * S - z * S];
const pt = (a: [number, number]) => a.map((n) => n.toFixed(1)).join(" ");
const poly = (pts: [number, number, number][], fill: string) => `<path d="M${pts.map((q) => pt(p(...q))).join("L")}Z" fill="${fill}"/>`;
const line = (pts: [number, number, number][], extra = "") => `<path d="M${pts.map((q) => pt(p(...q))).join("L")}" fill="none" ${extra}/>`;
/* Рука или нога: толстая линия с контуром. */
const limb = (pts: [number, number, number][], w: number, color: string) => line(pts, `stroke-width="${w + 7}"`) + line(pts, `stroke="${color}" stroke-width="${w}"`);
const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: string, left: string, right: string) =>
  poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], left) +
  poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], right) +
  poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], top);
const tag = (x: number, y: number, text: string, fill: string, color: string) => {
  const w = text.length * 14.6 + 34;
  return `<rect x="${x - w / 2}" y="${y - 25}" width="${w}" height="50" rx="12" fill="${fill}" stroke="none"/><text x="${x}" y="${y + 9}" text-anchor="middle" fill="${color}" stroke="none" font-size="26" font-weight="700">${text}</text>`;
};

export function cameraScheme(l: SchemeLabels): string {
  const ink = "#0d0d0d", forest = "#224f10", sun = "#b0e454", line2 = "#afc899";
  const d = 1.06; // 1,5 м по диагонали
  const phone = p(d, -d, 1.42), foot = p(d, -d, 0);
  const arc = Array.from({ length: 13 }, (_, i) => { const a = (-Math.PI / 4) * (i / 12); return [0.62 * Math.cos(a), 0.62 * Math.sin(a), 0] as [number, number, number]; });
  const mid = p(0.6, -0.6, 0), ang = p(0.86, -0.3, 0);
  const head = p(-0.06, 0, 1.24);
  return `<svg viewBox="30 -58 880 590" role="img" aria-label="${l.alt}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;font-family:inherit">
<g stroke="${ink}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round">
${poly([[-1.35, -1.55, 0], [1.35, -1.55, 0], [1.35, 0.95, 0], [-1.35, 0.95, 0]], "#eaffd0").replace("/>", ' stroke="none"/>')}
${poly([[0, 0, 0], ...arc], sun).replace("/>", ' stroke="none"/>')}
${line([[0, 0, 0], [1.25, 0, 0]], `stroke="${forest}" stroke-dasharray="3 11" stroke-width="4"`)}
${line([[0, 0, 0], [d, -d, 0]], `stroke="${forest}" stroke-width="4"`)}
${[[-1.08, 0.68], [-0.46, 0.68], [-0.46, -0.68]].map(([x, y]) => line([[x, y, 0], [x, y, 0.7]], 'stroke-width="9"')).join("")}
${box(-1.12, -0.42, -0.72, 0.72, 0.68, 0.74, "#fff", line2, line2)}
${poly([[-0.94, -0.26, 0.75], [-0.62, -0.26, 0.75], [-0.62, 0.26, 0.75], [-0.94, 0.26, 0.75]], "#dff8be")}
${poly([[-0.94, -0.26, 0.75], [-0.94, 0.26, 0.75], [-1.02, 0.26, 1.09], [-1.02, -0.26, 1.09]], sun)}
${limb([[0.02, 0.12, 0.48], [-0.42, 0.14, 0.5], [-0.4, 0.14, 0.06]], 24, "#42513b")}
${limb([[0.02, -0.12, 0.48], [-0.42, -0.12, 0.5], [-0.4, -0.12, 0.06]], 24, "#42513b")}
${limb([[-0.02, -0.2, 1.0], [-0.3, -0.24, 0.8], [-0.66, -0.12, 0.79]], 17, forest)}
${line([[0, 0, 0.56], [-0.02, 0, 0.94]], 'stroke-width="67"')}${line([[0, 0, 0.56], [-0.02, 0, 0.94]], `stroke="${forest}" stroke-width="60"`)}
${limb([[-0.02, 0.2, 1.0], [-0.26, 0.28, 0.8], [-0.66, 0.12, 0.79]], 17, forest)}
<path d="M${head[0] - 4} ${head[1] + 14}v16" stroke-width="22"/>
<circle cx="${head[0]}" cy="${head[1]}" r="25" fill="#fff"/>
<path d="M${head[0] - 14} ${head[1] - 21}a25 25 0 1 1 14 46c-9-10-3-22-6-30-3-6-10-8-8-16z" fill="${ink}"/>
${line([[0.16, 0, 0.42], [0.16, 0, 0.12]], 'stroke-width="9"')}
${line([[-0.06, 0.2, 0.05], [0.16, 0, 0.12], [0.38, 0.2, 0.05]], 'stroke-width="8"')}${line([[-0.02, -0.22, 0.05], [0.16, 0, 0.12], [0.42, -0.12, 0.05]], 'stroke-width="8"')}
${box(-0.1, 0.24, -0.24, 0.24, 0.4, 0.46, "#fff", line2, line2)}
${box(0.2, 0.27, -0.23, 0.23, 0.5, 0.92, "#fff", line2, "#dff8be")}
${line([[d, -d, 0.42], [d + 0.24, -d + 0.02, 0]], 'stroke-width="6"')}${line([[d, -d, 0.42], [d - 0.05, -d + 0.26, 0]], 'stroke-width="6"')}${line([[d, -d, 0.42], [d - 0.16, -d - 0.16, 0]], 'stroke-width="6"')}
${line([[d, -d, 0.36], [d, -d, 1.3]], 'stroke-width="6"')}
<g transform="translate(${phone[0]} ${phone[1]})"><rect x="-23" y="-42" width="46" height="84" rx="9" fill="#fff"/><circle cx="0" cy="-27" r="5" fill="#d92d20" stroke="none"/><path d="M-9 24c0-22 18-22 18 0zM0 -4a7 7 0 1 0 .1 0z" fill="${sun}" stroke-width="2.500"/></g>
<path d="M${foot[0] + 102} ${phone[1]}V${foot[1]}m-12 0h24M${foot[0] + 90} ${phone[1]}h24" stroke="${forest}" stroke-width="4" fill="none"/>
</g>
${tag(ang[0] + 8, ang[1] + 34, "45°", ink, "#fff")}
${tag(mid[0] + 26, mid[1] - 38, l.distance, forest, "#fff")}
${tag(foot[0] + 102, (phone[1] + foot[1]) / 2, l.height, forest, "#fff")}
${tag(p(-1.02, 0.1, 1.09)[0] - 40, p(-1.02, 0, 1.09)[1] - 48, l.main, sun, ink)}
${tag(phone[0], phone[1] - 78, l.second, sun, ink)}
</svg>`;
}

/* Подписи по языкам. */
export const SCHEME: Record<string, SchemeLabels> = {
  ru: { main: "Компьютер", second: "Второй телефон", distance: "≈ 1,5 м", height: "1,2–1,5 м", alt: "Схема: телефон на штативе стоит сзади и сбоку под углом 45°, в 1,5 м от вас, на высоте 1,2–1,5 м" },
  kk: { main: "Компьютер", second: "Екінші телефон", distance: "≈ 1,5 м", height: "1,2–1,5 м", alt: "Сызба: штативтегі телефон артыңызда, бүйірде 45° бұрышпен, сізден 1,5 м жерде, 1,2–1,5 м биіктікте тұр" },
  en: { main: "Computer", second: "Second phone", distance: "≈ 1.5 m", height: "1.2–1.5 m", alt: "Diagram: a phone on a tripod stands behind you and to the side at 45°, 1.5 m away, 1.2–1.5 m high" },
};
