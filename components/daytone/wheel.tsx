"use client";

import { useEffect, useRef, useState } from "react";
import { ThinIcon, type Thin } from "./thin";

// Things to ask it for, on a wheel seen from the front. It plays through once by itself when it comes on screen: each job
// types itself out fast, gets its tick and makes room for the next. After that the list scrolls, back and forth.
// All kinds of boring work, so nobody takes it for a job-hunting app. Not a count of what has been done: a claim like that
// needs the numbers to prove it first.
const JOBS: [icon: Thin, what: string][] = [
  ["mail", "Sort 100,000 emails"],
  ["receipt", "List ten years of receipts"],
  ["basket", "Do the weekly food shop"],
  ["calendar", "Prepare for the weekly meeting"],
  ["home", "Message every landlord"],
  ["news", "Sum up the morning news"],
  ["bag", "Apply for 1,000 jobs"],
  ["spark", "Anything else you do by hand"],
];
const STEP = 90; // px of scroll for each job, once it has played
const START = 80, KEY = 12, HOLD = 420; // ms: before typing, each letter, and the time to read it once it is ticked
const LAST = JOBS.length - 1;

export function Wheel({ title }: { title: string }) {
  const wheel = useRef<HTMLDivElement>(null);
  const roll = useRef<HTMLDivElement>(null);
  const [{ n, seen, c }, set] = useState({ n: 0, seen: 0, c: 0 }); // in the middle, the furthest one reached, its letters typed
  const [on, setOn] = useState(false);
  const full = JOBS[seen][1].length;
  const played = seen === LAST && c > full;

  useEffect(() => {
    const el = wheel.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const look = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      look.disconnect();
      if (still) set({ n: LAST, seen: LAST, c: JOBS[LAST][1].length + 1 });
      else setOn(true);
    }, { threshold: 0.7 });
    look.observe(el);
    return () => look.disconnect();
  }, []);

  useEffect(() => {
    if (!on || played) return;
    const t = window.setTimeout(
      () => set((was) => (c > full ? { n: was.seen + 1, seen: was.seen + 1, c: 0 } : { ...was, c: was.c + 1 })),
      c > full ? HOLD : c === 0 ? START : KEY,
    );
    return () => window.clearTimeout(t);
  }, [on, played, c, full]);

  // It ends on the last one, so scrolling down carries on down the page and scrolling up goes back through the list.
  useEffect(() => {
    if (played && roll.current) roll.current.scrollTop = LAST * STEP;
  }, [played]);
  const turn = () => {
    if (!played || !roll.current) return;
    const at = Math.min(LAST, Math.max(0, Math.round(roll.current.scrollTop / STEP)));
    set((was) => (was.n === at ? was : { ...was, n: at }));
  };

  return (
    <>
      <h2>{title}</h2>
      <div className="wheel" ref={wheel} aria-hidden="true">
        {JOBS.map(([icon, what], k) => {
          const done = k < seen || (k === seen && c > full);
          return (
            <div key={what} className={`w-bar glass${done ? " done" : ""}`} style={{ "--d": k - n, "--far": Math.min(2, Math.abs(k - n)), "--hue": `var(--day-${((k * 2) % 12) + 1})` } as React.CSSProperties}>
              <ThinIcon name={icon} />
              <p>{k < seen ? what : k === seen ? what.slice(0, c) : ""}{k === seen && !done && <i />}</p>
              <svg className="w-tick" viewBox="0 0 28 28"><circle cx="14" cy="14" r="12" /><circle cx="14" cy="14" r="12" pathLength="1" /><path d="m9 14.500 3.500 3.500 7-7.500" pathLength="1" /></svg>
            </div>
          );
        })}
        <div className={`w-roll${played ? " free" : ""}`} ref={roll} onScroll={turn} tabIndex={-1}><div style={{ height: `calc(100% + ${LAST * STEP}px)` }} /></div>
      </div>
      <ul className="unseen">{JOBS.map(([, what]) => <li key={what}>{what}</li>)}</ul>
    </>
  );
}
