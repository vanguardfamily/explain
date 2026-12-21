"use client";

import { useState } from "react";
import type { Pricing } from "@/content/guide";
import { getT } from "@/i18n/ui";

export function PriceBuilder({ pricing: p, checked, locale }: { pricing: Pricing; checked: string; locale: string }) {
  const t = getT(locale);
  const [base, setBase] = useState(p.bases[0].id);
  const [on, setOn] = useState<string[]>([]);
  const b = p.bases.find((x) => x.id === base) ?? p.bases[0];
  const extra = p.options.filter((o) => on.includes(o.id));
  const money = (v: number) => (p.currency === "$" ? `$${v}` : `${v} ¥`);
  const total = extra.reduce((s, o) => s + o.add, b.price);

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1fr_17rem]">
      <div className="grid gap-6">
        {p.bases.length > 1 ? (
          <fieldset>
            <legend className="mb-3 font-bold">{p.baseLabel}</legend>
            <div className="grid gap-2">
              {p.bases.map((x) => (
                <label key={x.id} className="choice">
                  <input type="radio" name={"base-" + p.baseLabel} checked={x.id === base} onChange={() => setBase(x.id)} />
                  <span className="flex-1 font-semibold">{x.label}</span>
                  <span className="font-bold">{money(x.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
        {p.options.length ? (
          <fieldset>
            <legend className="mb-3 font-bold">{t("За доплату")}</legend>
            <div className="grid gap-2">
              {p.options.map((o) => (
                <label key={o.id} className="choice !items-start">
                  <input type="checkbox" className="mt-0.5" checked={on.includes(o.id)} onChange={() => setOn((v) => (v.includes(o.id) ? v.filter((i) => i !== o.id) : [...v, o.id]))} />
                  <span className="flex-1">
                    <span className="block font-semibold">{o.label}</span>
                    <span className="mt-0.5 block text-[0.95rem] leading-snug text-ink-soft">{o.note}</span>
                  </span>
                  <span className="font-bold">+{money(o.add)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
        <div>
          <p className="mb-1 font-bold">{t("Другие сборы")}</p>
          <dl>
            {p.fees.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                <dt className="leading-snug">{f.label}</dt>
                <dd className="max-w-[45%] text-right font-bold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="receipt md:sticky md:top-24" aria-live="polite">
        <p className="font-bold">{t("Итого")}</p>
        <p className="display mt-1 text-[3.25rem]">{money(total)}</p>
        <ul className="mt-4 border-t-2 border-dashed border-ink/30 pt-4 text-[0.95rem]">
          <li className="flex justify-between gap-3 py-1"><span>{b.label}</span><b>{money(b.price)}</b></li>
          {extra.map((o) => (
            <li key={o.id} className="flex justify-between gap-3 py-1 leading-snug"><span>{o.label}</span><b>+{money(o.add)}</b></li>
          ))}
        </ul>
        <p className="mt-4 text-[0.95rem] font-semibold leading-snug">{p.tip}</p>
        <p className="mt-4 text-sm leading-snug text-ink/70">{t("Цена организатора, проверено")}: {checked}. {t("Налог и точная сумма видны при оплате.")}</p>
      </div>
    </div>
  );
}
