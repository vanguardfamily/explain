"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clientStories } from "@/lib/client-stories";

type Story = (typeof clientStories)[number];
type StoryKind = Story["kind"];

function storyLabel(kind: StoryKind, ru: boolean) {
  return kind === "review" ? (ru ? "Отзыв клиента" : "Клиент пікірі") : (ru ? "Результат экзамена" : "Емтихан нәтижесі");
}

function StoryCarousel({ kind, ru, viewerOpen, onOpen }: {
  kind: StoryKind;
  ru: boolean;
  viewerOpen: boolean;
  onOpen: (item: Story) => void;
}) {
  const items = clientStories.filter((item) => item.kind === kind);
  const track = useRef<HTMLUListElement>(null);
  const region = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const [progress, setProgress] = useState(0);
  const isReview = kind === "review";
  const heading = isReview ? (ru ? "Отзывы клиентов" : "Клиенттердің пікірлері") : (ru ? "Результаты экзаменов" : "Емтихан нәтижелері");

  function advance() {
    const element = track.current;
    if (!element) return;
    const max = element.scrollWidth - element.clientWidth;
    const first = element.firstElementChild as HTMLElement | null;
    const step = (first?.offsetWidth ?? element.clientWidth) + parseFloat(getComputedStyle(element).columnGap || "0");
    const target = element.scrollLeft >= max - 5 ? 0 : Math.min(max, element.scrollLeft + step);
    element.scrollTo({ left: target, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; }, { threshold: 0.1 });
    observer.observe(element);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!viewerOpen && !motion.matches && !document.hidden && visible.current) advance();
    }, 3000);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, [viewerOpen]);

  return <section ref={region} className="client-story-group story-carousel" aria-label={heading} aria-roledescription="карусель">
    <div className="story-carousel-heading">
      <h3>{heading}</h3>
    </div>
    <ul ref={track} className="client-story-grid story-carousel-track"
      onScroll={(event) => { const element = event.currentTarget; const max = element.scrollWidth - element.clientWidth; setProgress(max > 0 ? element.scrollLeft / max : 0); }}>
      {items.map((item, index) => {
        const label = `${storyLabel(kind, ru)} ${index + 1}`;
        return <li key={item.id}>
          <a href={item.src} aria-haspopup="dialog" aria-label={`${ru ? "Открыть" : "Ашу"}: ${label}`} onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onOpen(item);
          }}>
            <Image src={item.src} alt={label} width={item.width} height={item.height} sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 320px" />
            <span className="story-card-caption"><span>{label}</span><span className="story-open">{ru ? "Открыть" : "Ашу"} <span aria-hidden="true">↗</span></span></span>
          </a>
        </li>;
      })}
    </ul>
    <div className="story-carousel-footer">
      <div className="story-carousel-progress" aria-hidden="true"><span style={{ transform: `translateX(${Math.max(0, Math.min(1, progress)) * 300}%)` }} /></div>
    </div>
  </section>;
}

export function ClientStories({ locale }: { locale: "ru" | "kk" }) {
  const ru = locale === "ru";
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Story | null>(null);
  const isOpen = selected !== null;
  const group = selected ? clientStories.filter((item) => item.kind === selected.kind) : [];
  const index = group.findIndex((item) => item.id === selected?.id);
  const label = selected ? `${storyLabel(selected.kind, ru)} ${index + 1}` : "";

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  function navigate(direction: number) {
    if (group.length) setSelected(group[(index + direction + group.length) % group.length]);
  }

  return <div className="client-stories">
    <p className="mt-4 text-ink-soft">{ru ? "Нажмите на любой снимок, чтобы посмотреть крупнее." : "Үлкейтіп көру үшін кез келген суретті басыңыз."}</p>
    {(["review", "result"] as const).map((kind) => <StoryCarousel key={kind} kind={kind} ru={ru} viewerOpen={isOpen} onOpen={(item) => {
      setSelected(item);
      dialog.current?.showModal();
    }} />)}
    <dialog ref={dialog} className="story-dialog" aria-labelledby="story-dialog-title" onClose={() => setSelected(null)}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); navigate(event.key === "ArrowRight" ? 1 : -1); }
      }}>
      <div className="story-viewer">
        <div className="story-viewer-header">
          <p id="story-dialog-title" aria-live="polite">{label}</p>
          <button type="button" className="story-close" onClick={() => dialog.current?.close()}>{ru ? "Закрыть" : "Жабу"} <span aria-hidden="true">×</span></button>
        </div>
        <div className="story-viewer-image">
          {selected && <Image key={selected.id} src={selected.src} alt={label} width={selected.width} height={selected.height} unoptimized />}
        </div>
        <div className="story-viewer-footer">
          <button type="button" onClick={() => navigate(-1)}><span aria-hidden="true">←</span> {ru ? "Назад" : "Артқа"}</button>
          <span className="story-viewer-count">{index + 1} / {group.length}</span>
          <button type="button" onClick={() => navigate(1)}>{ru ? "Далее" : "Келесі"} <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </dialog>
  </div>;
}
