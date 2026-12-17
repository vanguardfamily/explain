"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

type RevealTag = "div" | "li" | "h2" | "ul";

type RevealProps = {
  as?: RevealTag;
  delay?: number;
  className?: string;
  children: ReactNode;
};

export function Reveal({
  as = "div",
  delay = 0,
  className = "",
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    // Tall blocks can never reach a fixed 20% ratio, so scale the
    // threshold to the viewport instead of stalling below the fold.
    const threshold = Math.min(
      0.2,
      (window.innerHeight * 0.5) / Math.max(el.offsetHeight, 1),
    );

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setState("shown");
          io.disconnect();
        } else {
          setState("hidden");
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const classes =
    `${className} reveal` +
    (state === "hidden" ? " reveal-hidden" : "") +
    (state === "shown" ? " reveal-shown" : "");
  const style = { transitionDelay: `${delay}ms` };

  if (as === "li") {
    return (
      <li ref={ref as Ref<HTMLLIElement>} className={classes} style={style}>
        {children}
      </li>
    );
  }

  if (as === "h2") {
    return (
      <h2 ref={ref as Ref<HTMLHeadingElement>} className={classes} style={style}>
        {children}
      </h2>
    );
  }

  if (as === "ul") {
    return (
      <ul ref={ref as Ref<HTMLUListElement>} className={classes} style={style}>
        {children}
      </ul>
    );
  }

  return (
    <div ref={ref as Ref<HTMLDivElement>} className={classes} style={style}>
      {children}
    </div>
  );
}
