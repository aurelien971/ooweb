"use client";

import { useEffect, useRef } from "react";

// The ring of the logo's stopwatch, without its hand: the same thirty-six ticks as the O of the wordmark, a long one every third,
// in the same colours from midday at the top. Drawn finer because it is so much bigger, and softened towards the page, so it
// glows rather than shouts. The ticks light up clockwise the first time it is on screen.
const TICKS = Array.from({ length: 36 }, (_, i) => i);

export function Dial({ className = "" }: { className?: string }) {
  const ring = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add("on");
      watch.disconnect();
    }, { threshold: 0.5 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <svg ref={ring} className={`dial ${className}`} viewBox="-101 -101 202 202" aria-hidden="true">
      {TICKS.map((i) => {
        const hour = Math.floor(i / 3) + 1;
        const main = i % 3 === 0;
        return (
          <line
            key={i}
            className={`${main ? "main" : ""} lit`}
            y1={main ? -100 : -98.8}
            y2={main ? -88 : -92}
            transform={`rotate(${i * 10})`}
            style={{ "--at": i, "--tick": `color-mix(in oklab, var(--day-${hour}), var(--day-${(hour % 12) + 1}) ${Math.round((i % 3) * 33.3)}%)` } as React.CSSProperties}
          />
        );
      })}
    </svg>
  );
}
