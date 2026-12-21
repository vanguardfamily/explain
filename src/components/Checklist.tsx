"use client";

import { useSyncExternalStore } from "react";
import type { CheckGroup } from "@/content/guide";
import { getT } from "@/i18n/ui";

const EVT = "ea-check";
const read = (k: string) => { try { return localStorage.getItem(k) ?? "[]"; } catch { return "[]"; } };
const subscribe = (cb: () => void) => {
  window.addEventListener(EVT, cb);
  return () => window.removeEventListener(EVT, cb);
};

/* Отметки сохраняются на этом устройстве. */
export function Checklist({ id, groups, locale }: { id: string; groups: CheckGroup[]; locale: string }) {
  const t = getT(locale);
  const key = `ea-check-${id}-${locale}`;
  const done: string[] = JSON.parse(useSyncExternalStore(subscribe, () => read(key), () => "[]"));
  const all = groups.flatMap((g) => g.items);
  const n = all.filter((i) => done.includes(i)).length;
  const toggle = (i: string) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* приватный режим */ }
    window.dispatchEvent(new Event(EVT));
  };
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-paper">
          <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${(n / all.length) * 100}%` }} />
        </div>
        <p className="font-bold" aria-live="polite">{n === all.length ? t("Всё готово!") : t("{n} из {m}", { n, m: all.length })}</p>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {groups.map((g) => (
          <fieldset key={g.when}>
            <legend className="display text-lg">{g.when}</legend>
            <div className="mt-2 divide-y divide-line">
              {g.items.map((i) => (
                <label key={i} className="check">
                  <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />
                  <span className="leading-snug">{i}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
