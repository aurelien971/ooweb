"use client";

import { useEffect, useRef, useState } from "react";
import { Dial } from "./dial";

// Why pick it: a small stopwatch with a fine line to each of four short reasons. The hand goes from one to the next, and
// the one it points at lights up. All of them stay readable, and it stands still for someone who asked for less movement.
// A task asks before it sends, orders or pays until its owner turns that off.
// Clockwise from the top left. `turn` is where the hand looks, in degrees from the top.
const WHY: { what: React.ReactNode; hue: number; turn: number; line: string }[] = [
  { what: <>Up to <b>55× cheaper</b></>, hue: 1, turn: -58, line: "M383 168C340 142 336 84 286 84" },
  { what: "Unlimited tasks", hue: 10, turn: 58, line: "M537 168C580 142 584 84 634 84" },
  { what: "Asks before it sends", hue: 5, turn: 122, line: "M537 232C580 258 584 316 634 316" },
  { what: "Files stay on your Mac", hue: 9, turn: 238, line: "M383 232C340 258 336 316 286 316" },
];
const STAY = 2200; // ms on each

export function Points() {
  const box = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(-1); // how many times the hand has moved on; -1 until it is on screen

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let timer = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const watch = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      setN((was) => Math.max(0, was));
      if (!still) timer = window.setInterval(() => setN((was) => was + 1), STAY);
    }, { threshold: 0.4 });
    watch.observe(el);
    return () => {
      window.clearInterval(timer);
      watch.disconnect();
    };
  }, []);

  const at = Math.max(0, n);
  return (
    <div ref={box} className={n < 0 ? "points" : "points on"}>
      <svg className="lines" viewBox="0 0 920 400" aria-hidden="true">
        {WHY.map(({ hue, line }, i) => <path key={line} className={i === at % 4 ? "now" : ""} d={line} pathLength="1" style={{ "--hue": `var(--day-${hue})` } as React.CSSProperties} />)}
      </svg>
      <div className="watch" aria-hidden="true">
        <Dial />
        <i style={{ transform: `rotate(${WHY[at % 4].turn + Math.floor(at / 4) * 360}deg)` }} />
      </div>
      <ul>
        {WHY.map(({ what, hue }, i) => <li key={hue} className={i === at % 4 ? "now" : ""} style={{ "--hue": `var(--day-${hue})` } as React.CSSProperties}>{what}</li>)}
      </ul>
    </div>
  );
}
