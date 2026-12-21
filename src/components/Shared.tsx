import type { SUPPORT } from "@/content/guide";
import type { ExamView } from "@/content/localize";
import { getT } from "@/i18n/ui";
import { Art } from "./Art";
import { Icon } from "./Icon";

export function AllowBan({ exam: e, locale }: { exam: ExamView; locale: string }) {
  const t = getT(locale);
  return (
    <div className="grid overflow-hidden rounded-2xl md:grid-cols-2">
      {[{ t: "Можно", l: e.allowed, a: e.art.allowed, ok: true, c: "bg-sun on-sun" }, { t: "Нельзя", l: e.banned, a: e.art.banned, ok: false, c: "bg-white" }].map((s) => (
        <div key={s.t} className={"p-6 sm:p-8 " + s.c}>
          <h3 className="flex items-center gap-3 text-xl">
            <span className={"flex h-8 w-8 items-center justify-center rounded-full text-white " + (s.ok ? "bg-accent" : "bg-danger")}><Icon name={s.ok ? "check" : "x"} size={18} /></span>
            {t(s.t)}
          </h3>
          <ul className="mt-6 grid gap-5">
            {s.l.map((x, i) => (<li key={x} className="group flex items-center gap-5 leading-snug"><Art name={s.a[i]} size={52} />{x}</li>))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Support({ support }: { support: typeof SUPPORT }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl">
      {support.map((s, i) => (
        <li key={s.title} className={"group grid gap-4 p-6 sm:p-8 md:grid-cols-[15rem_1fr] md:gap-10 " + (i === 0 ? "bg-sun on-sun" : "bg-white")}>
          <div><Art name={i === 0 ? "house" : "cert"} size={64} /><h3 className="mt-4 text-xl">{s.title}</h3></div>
          <ul className="grid gap-2.5">
            {s.items.map((x) => (<li key={x} className="flex gap-3 leading-snug"><Icon name="check" className="mt-0.5 text-accent" />{x}</li>))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
