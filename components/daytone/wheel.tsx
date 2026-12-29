"use client";

import { useEffect, useRef, useState } from "react";
import { ThinIcon, type Thin } from "./thin";

// Things to ask it for, on a wheel seen from the front. The page's own scroll turns it: one short step of scroll (STEP) is
// one job, forwards or back. The one that arrives in the middle types itself out fast and gets its tick.
// All kinds of boring work, so nobody takes it for a job-hunting app. Not a count of what has been done: a claim like that
// needs the numbers to prove it first.
const JOBS: [icon: Thin, what: string][] = [
  ["mail", "Sort 100,000 emails"],
  ["receipt", "List ten years of receipts"],
  ["basket", "Do the weekly food shop"],
  ["home", "Message every landlord"],
  ["news", "Sum up the morning news"],
  ["bag", "Apply for 1,000 jobs"],
];
const STEP = 130; // px of scroll for each job: about one notch of a mouse wheel
const START = 90, KEY = 14; // ms: before typing, then each letter

export function Wheel({ title, children }: { title: string; children?: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [{ n, seen, c }, set] = useState({ n: 0, seen: 0, c: 0 }); // in the middle, the furthest one reached, its letters typed
  const [on, setOn] = useState(false);
  const full = JOBS[seen][1].length;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const turn = () => {
      const past = -el.getBoundingClientRect().top;
      const at = Math.min(JOBS.length - 1, Math.max(0, Math.round(past / STEP)));
      set((was) => (was.n === at ? was : at > was.seen ? { n: at, seen: at, c: 0 } : { ...was, n: at }));
      if (past > -window.innerHeight * 0.4) setOn(true);
    };
    turn();
    window.addEventListener("scroll", turn, { passive: true });
    window.addEventListener("resize", turn);
    return () => {
      window.removeEventListener("scroll", turn);
      window.removeEventListener("resize", turn);
    };
  }, []);

  useEffect(() => {
    if (!on || c > full) return;
    const t = window.setTimeout(() => set((was) => ({ ...was, c: was.c + 1 })), c === 0 ? START : KEY);
    return () => window.clearTimeout(t);
  }, [on, c, full, seen]);

  return (
    <div className="turner" ref={box} style={{ "--steps": `${(JOBS.length - 1) * STEP}px` } as React.CSSProperties}>
      <div className="held">
        <h2>{title}</h2>
        <div className="wheel" aria-hidden="true">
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
        </div>
        <ul className="unseen">{JOBS.map(([, what]) => <li key={what}>{what}</li>)}</ul>
        {children}
      </div>
    </div>
  );
}
