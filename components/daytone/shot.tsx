"use client";

import { useEffect, useRef, useState } from "react";
import type { Case } from "@/lib/cases";
import { AppWindow, Glyph, Watch } from "./app-window";
import { MacBook, useFit } from "./macbook";

// One job, start to finish, in the app itself: it is typed, the app asks what it needs, the result comes in line by line.
// It plays once when it is on screen, then rests on the result. The three words under it go to each part.
const LETTER = 26, ASK = 1500, THINK = 1500, ROW = 420, REST = 900; // ms

type Job = Pick<Case, "say" | "name" | "asks" | "get" | "heads" | "rows">;

export function Shot({ job }: { job: Job }) {
  const root = useRef<HTMLDivElement>(null);
  const [room, fit] = useFit();
  const [ms, setMs] = useState(0);
  const [go, setGo] = useState(false);
  const typed = job.say.length * LETTER + REST;
  const asked = typed + job.asks.length * ASK;
  const begun = asked + THINK;
  const end = begun + (job.rows.length + 1) * ROW;
  const over = ms >= end;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMs(end);
      else setGo(true);
      watch.disconnect();
    }, { threshold: 0.5 });
    watch.observe(el);
    return () => watch.disconnect();
  }, [end]);

  useEffect(() => {
    if (!go || over) return;
    let frame = 0, last = performance.now();
    const tick = (now: number) => {
      const past = Math.min(100, now - last); // a tab left and come back to carries on where it was
      last = now;
      setMs((was) => was + past);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [go, over]);

  const q = Math.floor((ms - typed) / ASK);
  const part = ms < typed ? 0 : ms < asked ? 1 : 2;
  const to = (at: number) => { setMs(at); setGo(true); };
  return (
    <div className="mac-demo shot" ref={root}>
      <div aria-hidden="true">
        <MacBook room={room} fit={fit} app="Daytone">
          <AppWindow task={part === 0 ? undefined : job.name} note={part === 1 ? "Not set up yet" : undefined} live={part === 2 && !over}>
            {part === 0 ? (
              <div className="m-in d-new">
                <Watch />
                <p className="m-say">What should it do?</p>
                <p className="d-type"><span>{job.say.slice(0, Math.floor(ms / LETTER))}<i className="f-ins" /></span><b className={ms > typed - 260 ? "press" : undefined}><svg className="icon" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></svg></b></p>
              </div>
            ) : part === 1 ? (
              <div className="m-in" key={q}>
                <p className="m-small">Question {q + 1} of {job.asks.length}</p>
                <p className="m-say">{job.asks[q]}</p>
                <p className="d-own"><em>Say it your own way</em><Glyph name="mic" /></p>
              </div>
            ) : ms < begun ? (
              <div className="m-in d-think"><Watch fast /><p>On it</p><span><i /></span></div>
            ) : (
              <div className="d-answer">
                <p className="d-title">{job.name}</p>
                <div className="d-table s-table">
                  <p>{job.heads.map((h) => <span key={h}>{h}</span>)}</p>
                  {job.rows.slice(0, Math.floor((ms - begun) / ROW)).map((row) => <p key={row[0]}>{row.map((cell, i) => <span key={i}>{cell}</span>)}</p>)}
                </div>
              </div>
            )}
          </AppWindow>
        </MacBook>
      </div>
      <div className="parts" style={{ "--now": part } as React.CSSProperties}>
        {["Say it", "Answer it", "Get it back"].map((name, i) => <button key={name} type="button" aria-pressed={i === part} onClick={() => to([0, typed, begun][i])}>{name}</button>)}
      </div>
      {/* the same words for people who listen to the page, and for search engines */}
      <div className="unseen">
        <p>You say: {job.say}</p>
        <p>It may ask:</p>
        <ul>{job.asks.map((x) => <li key={x}>{x}</li>)}</ul>
        <table>
          <caption>{job.get}</caption>
          <thead><tr>{job.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{job.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
