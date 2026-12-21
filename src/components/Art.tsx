"use client";

import { useEffect, useRef } from "react";
import { ART } from "@/content/art";

/* Рисунок прорисовывается один раз, когда попадает на экран. */
export function Art({ name, size = 56, className = "" }: { name: string; size?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("wait");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.replace("wait", "in");
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const a = ART[name];
  return (
    <svg ref={ref} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={"art shrink-0 " + (a.dark ? "art-dark " : "") + className}>
      {a.f.map((d) => (<path key={d} d={d} className="art-f" />))}
      {a.s.map((d) => (<path key={d} d={d} className="art-s" pathLength={1} />))}
      <g className="art-m">{a.m?.map((d) => (<path key={d} d={d} className="art-s" pathLength={1} />))}</g>
    </svg>
  );
}
