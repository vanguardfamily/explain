import { SUPPORT } from "@/content/guide";
import { Icon } from "./Icon";

export function AllowBan({ allowed, banned }: { allowed: string[]; banned: string[] }) {
  return (
    <div className="grid overflow-hidden rounded-2xl md:grid-cols-2">
      {[{ t: "Можно", l: allowed, i: "check", c: "bg-sun" }, { t: "Нельзя", l: banned, i: "x", c: "bg-white" }].map((s) => (
        <div key={s.t} className={"p-6 sm:p-8 " + s.c}>
          <h3 className="text-xl">{s.t}</h3>
          <ul className="mt-4 grid gap-3.5">
            {s.l.map((x) => (
              <li key={x} className="flex gap-3 leading-snug"><Icon name={s.i} className={"mt-0.5 " + (s.i === "x" ? "text-danger" : "text-accent")} />{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Support() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl">
      {SUPPORT.map((s, i) => (
        <li key={s.title} className={"grid gap-4 p-6 sm:p-8 md:grid-cols-[15rem_1fr] md:gap-10 " + (i === 0 ? "bg-sun" : "bg-white")}>
          <h3 className="text-xl">{s.title}</h3>
          <ul className="grid gap-2.5">
            {s.items.map((x) => (<li key={x} className="flex gap-3 leading-snug"><Icon name="check" className="mt-0.5 text-accent" />{x}</li>))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
