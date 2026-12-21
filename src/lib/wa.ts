import { SITE } from "./site";

export const WA_NUMBER = SITE.whatsapp.replace(/\D/g, "");

export function waLink(message?: string) {
  const base = `https://wa.me/${WA_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function waDisplay() {
  const d = WA_NUMBER;
  // 77477732345 -> +7 747 773 2345
  return d.length === 11
    ? `+${d[0]} ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7)}`
    : `+${d}`;
}
