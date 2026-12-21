"use client";

import { useState } from "react";
import type { Video } from "@/content/guide";
import { getT } from "@/i18n/ui";

/* Превью с YouTube; плеер грузится только после нажатия. */
export function Videos({ videos, locale }: { videos: Video[]; locale: string }) {
  const t = getT(locale);
  const [cur, setCur] = useState(videos[0].id);
  const [play, setPlay] = useState(false);
  const v = videos.find((x) => x.id === cur) ?? videos[0];
  return (
    <div className="grid gap-4 md:grid-cols-[1.55fr_1fr]">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
          {play ? (
            <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          ) : (
            <button type="button" onClick={() => setPlay(true)} className="group block h-full w-full" aria-label={`${t("Смотреть")}: ${v.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100" />
              <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-ink">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </button>
          )}
        </div>
        <p className="mt-3 text-lg font-bold leading-snug">{v.title}</p>
        <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="text-[0.95rem] font-semibold text-accent underline underline-offset-4">{t("Открыть на YouTube")}</a>
      </div>
      <ol className="grid content-start gap-1">
        {videos.map((x) => (
          <li key={x.id}>
            <button type="button" aria-pressed={x.id === cur} onClick={() => { setCur(x.id); setPlay(true); }} className={"flex w-full items-center gap-3 rounded-xl p-2 text-left " + (x.id === cur ? "bg-white" : "hover:bg-white/60")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`} alt="" loading="lazy" className="aspect-video w-24 shrink-0 rounded-lg bg-ink object-cover" />
              <span className="min-w-0">
                <span className="block text-[0.95rem] font-semibold leading-snug">{x.title}</span>
                {x.source !== "YouTube" ? <span className="text-sm text-ink-soft">{x.source}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
