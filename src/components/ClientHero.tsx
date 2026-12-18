"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { getDict } from "@/i18n/translations";
import { useLocale } from "@/lib/locale-context";
import { COUNTRIES } from "@/lib/site";
import { CTAButton } from "./CTA";

/* Первый экран: бронь оплачена + интерактивный маршрут из 3 этапов. */
export function ClientHero() {
  const locale = useLocale();
  const t = getDict(locale);
  const c = t.client;
  const stages = c.route.stages;
  const [active, setActive] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const motionAllowed = useRef(false);
  const pendingTilt = useRef<{ x: number; y: number } | null>(null);
  const tiltFrame = useRef(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    const sync = () => {
      motionAllowed.current = preference.matches;
      scene.current?.style.setProperty("--tilt-x", "0deg");
      scene.current?.style.setProperty("--tilt-y", "0deg");
    };
    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      cancelAnimationFrame(tiltFrame.current);
    };
  }, []);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!motionAllowed.current || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pendingTilt.current = {
      x: (event.clientY - rect.top) / rect.height - 0.5,
      y: (event.clientX - rect.left) / rect.width - 0.5,
    };
    if (tiltFrame.current) return;
    tiltFrame.current = requestAnimationFrame(() => {
      tiltFrame.current = 0;
      const tilt = pendingTilt.current;
      if (!tilt || !scene.current) return;
      scene.current.style.setProperty("--tilt-x", `${tilt.x * -8}deg`);
      scene.current.style.setProperty("--tilt-y", `${tilt.y * 10}deg`);
    });
  };

  const onPointerLeave = () => {
    pendingTilt.current = null;
    cancelAnimationFrame(tiltFrame.current);
    tiltFrame.current = 0;
    scene.current?.style.setProperty("--tilt-x", "0deg");
    scene.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section className="home-hero">
      <div className="container-x home-hero-grid">
        <div className="home-hero-copy">
          <p className="hero-eyebrow"><span /> {c.label}</p>
          <h1>
            <span className="hero-title-primary">{c.h1}</span>
          </h1>
          <p className="hero-lede">{c.lede}</p>
          <ul
            className="hero-flags"
            aria-label={locale === "kk" ? "Жұмыс істейтін елдер" : "Страны работы"}
          >
            {COUNTRIES.map((country) => (
              <li key={country.code}>
                <span
                  className="flag-emoji"
                  aria-hidden="true"
                  style={{
                    backgroundImage: `url(/flags/${country.code}.svg)`,
                  }}
                />
                {country.name[locale]}
              </li>
            ))}
          </ul>
          <div className="hero-actions"><CTAButton /></div>
          <p className="mt-4 max-w-md text-sm text-ink-soft">{c.heroNote}</p>
        </div>
        <div className="route-panel">
          <div className="route-topline"><span>{c.route.topline}</span><span className="route-status"><i /> ExamAssist</span></div>
          <div className="route-viewport" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
            <div className="route-sculpture" ref={scene} aria-hidden="true">
              <div className="route-orbit" />
              {stages.map((stage, index) => (
                <div key={stage.n} className="route-slab" style={{ "--stage": index } as CSSProperties}>
                  <span className="slab-number">{stage.n}</span>
                  <span className="slab-title">{stage.title}</span>
                  <span className="slab-indicator">↗</span>
                </div>
              ))}
              {stages.map((stage, index) => (
                <div
                  key={`lift-${stage.n}`}
                  className={`route-slab route-lift ${active === index ? "is-active" : ""}`}
                  style={{ "--stage": index } as CSSProperties}
                >
                  <span className="slab-number">{stage.n}</span>
                  <span className="slab-title">{stage.title}</span>
                  <span className="slab-indicator">↗</span>
                </div>
              ))}
              <div className="route-axis"><span>{c.route.start}</span><span>{c.route.end}</span></div>
            </div>
          </div>
          <div className="route-information">
            <div className="route-controls" role="group" aria-label={c.route.controlsLabel}>
              {stages.map((stage, index) => (
                <button
                  key={stage.n}
                  type="button"
                  aria-pressed={active === index}
                  aria-controls="route-description"
                  onClick={() => setActive(index)}
                >
                  <span aria-hidden="true">{stage.n}</span>
                  {stage.title}
                </button>
              ))}
            </div>
            <div className="route-description" id="route-description" aria-live="polite" aria-atomic="true"><p>{stages[active].text}</p></div>
            <p className="route-instruction">{c.route.instruction} <span aria-hidden="true">↗</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
