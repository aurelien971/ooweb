"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Case } from "@/lib/cases";
import { AppWindow, Glyph, Watch } from "./app-window";
import { Icon } from "./icon";
import { MacBook, useFit } from "./macbook";

// One job, start to finish, in the app itself: it is typed, the app asks and is answered, it reads each place, the result
// comes in, and then three things are asked for that make it more useful. A button gets a task of its own, seen in the
// sidebar. It plays once when it is on screen, then rests on the result. The words under it go to each part.
const KEY = 24, REST = 700; // ms: one letter, and a moment after
const ASK = { from: 600, sent: 500 }; // a question is read, answered, and the answer sent
const READ = 750, ROW = 380;
const MAKE = 900, PRESS = 1500, RUN = 1700, LOOK = 2300; // a change: made, its button pressed, its task run, looked at

type Job = Pick<Case, "say" | "name" | "asks" | "reads" | "get" | "heads" | "rows" | "doc" | "more">;
type Cut = { kind: "say" | "ask" | "read" | "get" | "more"; n: number; from: number; to: number };

const plan = (job: Job) => {
  const cuts: Cut[] = [];
  const add = (kind: Cut["kind"], n: number, long: number) => { const from = cuts.at(-1)?.to ?? 0; cuts.push({ kind, n, from, to: from + long }); };
  add("say", 0, job.say.length * KEY + REST);
  job.asks.forEach(([, a], n) => add("ask", n, ASK.from + a.length * KEY + ASK.sent + REST));
  add("read", 0, job.reads.length * READ + REST);
  add("get", 0, ((job.rows?.length ?? job.doc?.length ?? 0) + 1) * ROW + 1700);
  job.more.forEach((c, n) => add("more", n, 400 + c.say.length * KEY + 400 + MAKE + (c.sub ? PRESS + RUN : 0) + LOOK));
  return cuts;
};

// When each moment of a change comes, from its start
const moments = (c: Job["more"][number]) => {
  const typed = 400 + c.say.length * KEY, sent = typed + 400, made = sent + MAKE;
  return { typed, sent, made, press: made + PRESS, there: c.sub ? made + PRESS + RUN : made };
};

function Place({ from }: { from: Case["reads"][number][0] }) {
  return from === "calendar" ? <i className="s-cal"><b>12</b></i> : <img src={`/assets/apps/${from}.png`} alt="" />;
}

export function Shot({ job }: { job: Job }) {
  const root = useRef<HTMLDivElement>(null);
  const [room, fit] = useFit();
  const [t, setT] = useState(0);
  const [go, setGo] = useState(false);
  const [held, setHeld] = useState(false);
  const cuts = useMemo(() => plan(job), [job]);
  const end = cuts[cuts.length - 1].to;
  const over = t >= end;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setT(end);
      else setGo(true);
      watch.disconnect();
    }, { threshold: 0.5 });
    watch.observe(el);
    return () => watch.disconnect();
  }, [end]);

  useEffect(() => {
    if (!go || over || held) return;
    let frame = 0, last = performance.now();
    const tick = (now: number) => {
      const past = Math.min(100, now - last); // a tab left and come back to carries on where it was
      last = now;
      setT((was) => Math.min(end, was + past));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [go, over, held, end]);

  const cut = cuts.find((c) => t < c.to) ?? cuts[cuts.length - 1];
  const ms = t - cut.from;
  const part = ["say", "ask", "read", "get", "more"].indexOf(cut.kind);
  const to = (kind: Cut["kind"]) => { setT(cuts.find((c) => c.kind === kind)!.from); setHeld(false); setGo(true); };
  const toggle = over ? () => to("say") : () => { setGo(true); setHeld(!held && go); };
  const note = over ? "Play again" : held || !go ? "Play" : "Pause";

  // what has been asked for so far, and how far the latest is
  const change = cut.kind === "more" ? job.more[cut.n] : undefined;
  const when = change && moments(change);
  const making = !!when && ms >= when.sent && ms < when.made;
  const running = !!when && !!change?.sub && ms >= when.press && ms < when.there;
  const pressing = !!when && !!change?.sub && ms >= when.press - 160 && ms < when.press + 60;
  const asked = when && change && ms >= 400 && ms < when.sent ? change.say.slice(0, Math.floor((ms - 400) / KEY)) : "";
  const made = job.more.slice(0, cut.kind === "more" ? cut.n + (ms >= when!.made ? 1 : 0) : 0); // on the page
  const found = job.more.slice(0, cut.kind === "more" ? cut.n + (ms >= when!.there ? 1 : 0) : 0); // and filled in
  const button = made.findLast((c) => c.button);
  const lines = made.findLast((c) => c.note);
  const sub = made.findLast((c) => c.sub);
  const fresh = found.at(-1) === change ? change : undefined; // what just arrived is tinted for a moment

  const heads = [...(job.heads ?? []), ...found.flatMap((c) => (c.col ? [c.col[0]] : []))];
  const rows = job.rows?.map((row, i) => [...row, ...found.flatMap((c) => (c.col ? [c.col[1][i]] : []))]);
  // an upright screen has room for the name and one more thing: the newest
  const shown = heads.map((_, i) => i).filter((i) => !fit.tall || i === 0 || i === heads.length - 1 || (heads.length === job.heads?.length && i === 1));
  const tags = found.find((c) => c.tags)?.tags;
  const parts = [...found.flatMap((c) => (c.part ? [{ part: c.part, own: false, hot: c === fresh, first: 0 }] : [])), ...(job.doc ?? []).map((p, i, all) => ({ part: p, own: true, hot: false, first: all.slice(0, i).reduce((n, [, l]) => n + l.length, 0) }))];
  const fits = fit.tall && tags ? parts.slice(0, 2) : parts; // with where each came from, an upright screen has room for two
  const come = cut.kind === "get" ? Math.floor(ms / ROW) : 99;

  return (
    <div className="mac-demo shot" ref={root} data-playing={go && !over && !held ? "1" : undefined}>
      <div>
        <MacBook room={room} fit={fit} app="Daytone">
          <AppWindow task={cut.kind === "say" ? undefined : job.name} note={cut.kind === "ask" ? "Not set up yet" : undefined} live={cut.kind === "read"} sub={sub?.sub ? { name: sub.sub, live: running } : undefined}>
            {cut.kind === "say" ? (
              <div className="m-in d-new">
                <Watch />
                <p className="m-say">What do you want to automate?</p>
                <p className="d-type"><span>{job.say.slice(0, Math.floor(ms / KEY))}<i className="f-ins" /></span><b className={ms > cut.to - 260 ? "press" : undefined}><Icon id="i-arrow-up" /></b></p>
              </div>
            ) : cut.kind === "ask" ? (() => {
              const [q, a] = job.asks[cut.n];
              const all = ASK.from + a.length * KEY, sent = ms >= all + ASK.sent;
              return (
                <div className="m-in" key={cut.n}>
                  <p className="m-small">Question {cut.n + 1} of {job.asks.length}</p>
                  <p className="m-say">{q}</p>
                  <p className={sent ? "d-own s-own sent" : "d-own s-own"}>
                    {ms < ASK.from ? <em>Say it your own way</em> : <span>{a.slice(0, Math.floor((ms - ASK.from) / KEY))}{!sent && <i className="f-ins" />}</span>}
                    {ms < ASK.from ? <Glyph name="mic" /> : <Icon id={sent ? "i-check" : "i-arrow-up"} />}
                  </p>
                </div>
              );
            })() : cut.kind === "read" ? (
              <div className="m-in s-read">
                <Watch fast />
                <p className="m-say">Reading</p>
                <ul>{job.reads.map(([from, what], i) => <li key={what} className={ms > (i + 1) * READ ? "done" : ms > i * READ ? "now" : undefined}><Place from={from} /><span>{what}</span><Icon id="i-check" /></li>)}</ul>
              </div>
            ) : (
              <div className="d-answer s-answer">
                <p className="d-title">{job.name}</p>
                {button && <p className={`s-button${pressing ? " press" : ""}${running ? " run" : ""}`} key={button.button}>{running ? <i className="d-spin" /> : <Icon id="i-replay" />}{button.button}</p>}
                {lines && <p className={lines === fresh ? "s-note s-new" : "s-note"}><Glyph name="clock" />{lines.note}</p>}
                {rows ? (
                  <div className="d-table s-table" style={{ "--cols": `1.35fr repeat(${shown.length - 1}, 1fr)` } as React.CSSProperties}>
                    <p>{shown.map((i) => <span key={heads[i]}>{heads[i]}</span>)}</p>
                    {rows.slice(0, come).map((row) => <p key={row[0]}>{shown.map((i) => <span key={heads[i]} className={fresh?.col && i === heads.length - 1 ? "s-new" : undefined}>{row[i]}</span>)}</p>)}
                  </div>
                ) : (
                  <div className="s-doc">
                    {fits.slice(0, come).map(({ part: [head, said], own, hot, first }) => (
                      <div key={head} className={hot ? "s-new" : undefined}>
                        <p>{head}</p>
                        <ul>{said.map((line, i) => <li key={line}>{line}{own && tags && <small className={fresh?.tags ? "s-new" : undefined}>{tags[first + i]}</small>}</li>)}</ul>
                      </div>
                    ))}
                  </div>
                )}
                <div className="d-tell">
                  {when && change && ms >= when.sent && (
                    <p className="d-band" key={`${cut.n}${making}${running}`}>
                      {making || running ? <i className="d-spin" /> : <span className="ok-dot"><Icon id="i-check" /></span>}
                      <span><b>{making ? "Changing it…" : change.sub && ms < when.press ? "Your button is there" : running ? change.sub : change.did}</b>{running && <small>A small task of its own</small>}</span>
                    </p>
                  )}
                  <p className="d-type"><span>{asked ? <>{asked}<i className="f-ins" /></> : <em>Ask for a change</em>}</span>{asked ? <b className={ms > when!.sent - 200 ? "press" : undefined}><Icon id="i-arrow-up" /></b> : <Glyph name="mic" />}</p>
                </div>
              </div>
            )}
          </AppWindow>
          <button type="button" className={held && !over ? "m-tap held" : "m-tap"} onClick={toggle} aria-label={note}><Icon id="i-pause" /></button>
        </MacBook>
      </div>
      <div className="parts" style={{ "--now": part } as React.CSSProperties}>
        {([["say", "Say it"], ["ask", "Answer"], ["read", "It reads"], ["get", "Get it back"], ["more", "Improve it"]] as const).map(([kind, name], i) => <button key={name} type="button" aria-pressed={i === part} onClick={() => to(kind)}>{name}</button>)}
      </div>
      {/* the same words for people who listen to the page, and for search engines */}
      <div className="unseen">
        <p>You say: {job.say}</p>
        <p>It asks, and you answer:</p>
        <ul>{job.asks.map(([q, a]) => <li key={q}>{q} {a}</li>)}</ul>
        <p>It reads:</p>
        <ul>{job.reads.map(([, what]) => <li key={what}>{what}</li>)}</ul>
        <p>{job.get}:</p>
        {job.doc?.map(([head, said]) => <div key={head}><p>{head}</p><ul>{said.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
        {job.rows && (
          <table>
            <thead><tr>{job.heads?.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{job.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
          </table>
        )}
        <p>Then you ask for more:</p>
        <ul>{job.more.map((c) => <li key={c.say}>{c.say}</li>)}</ul>
      </div>
    </div>
  );
}
