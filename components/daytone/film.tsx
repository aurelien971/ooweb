"use client";

import { memo, useEffect, useRef, useState } from "react";
import { EXTRAS, JOBS, type Job } from "../mac-jobs";
import { AppWindow, Glyph, Watch } from "./app-window";
import { Clean, Columns, STAGES } from "./graph";
import { Check, Ready, STOP, Stop } from "./first";
import { Icon } from "./icon";
import { MacBook, useFit } from "./macbook";
import { ASK, AskSub, MAIL_MS, Mail, SUB, SubSet } from "./refresh";
import { Schedule } from "./schedule";

// The film, until the real screen recording is made (brand/daytone/FILM.md). One task from start to finish, all of it
// inside the Daytone app, drawn from the real app's own screens: the sentence is typed, it thinks, four questions are
// answered, it does the first job while you watch and waits for a yes, you say how many each run does and when it runs,
// then the others go by with a CV of their own. A subtask is made that reads the mail every morning, so the table keeps
// itself up to date over the week, and a graph is asked for, made cleaner, and given a tab for each stage.
// It starts from the beginning each time it comes on screen. A tap anywhere on the Mac pauses it and a tap plays it
// again; the bar underneath moves it to any part.
//
// Everything shown is worked out from one number, `t` (milliseconds into the film), so any moment can be
// jumped to. The root carries data-done / data-playing, for tests.

const CUTS: [name: string, ms: number, step: number][] = [
  ["type", 3200, 0],
  ["think", 3900, 0],
  ["q1", 2200, 1],
  ["q2", 2000, 1],
  ["cv", 2900, 1],
  ["q3", 2200, 1],
  ["ready", 3000, 2],
  ["tailor", 3600, 2],
  ["fill", 4400, 2],
  ["check", 4400, 2],
  ["stop", 4900, 3],
  ["when", 2200, 3],
  ["often", 2900, 3],
  ["set", 2700, 3],
  ["runs", 2600, 3],
  ["rest", 6600, 4],
  ["sub", 3900, 5],
  ["subthink", 1300, 5],
  ["subset", 2600, 5],
  ["mail", MAIL_MS, 5],
  ["table", 4400, 6],
  ["graph", 6200, 6],
  ["clean", 6400, 6],
  ["tabs", 8800, 6],
];
const TOTAL = CUTS.reduce((a, c) => a + c[1], 0);
const PARTS = ["The task", "The questions", "One while you watch", "How many, and when", "The work", "Keeping it fresh", "The answer"];
const APPROVED = 2500; // the moment the first one is approved
const FIFTY = 50; // how many it applies to; only the pages in mac-jobs.ts are shown going by
const STEP_MS = PARTS.map((_, s) => CUTS.filter((c) => c[2] === s).reduce((a, c) => a + c[1], 0));
const STEP_AT = STEP_MS.map((_, s) => STEP_MS.slice(0, s).reduce((a, c) => a + c, 0));
const TASK = "Apply for 50 jobs for me";
const NAME = "Apply for jobs";
const THOUGHTS = ["Checking what you said…", "Working out what you want done…", "Writing your questions…"];
const OTHERS = ["Sum up my inbox each morning", "Do my weekly food shop", "Send my receipts to accounts"];
// what is asked for at the end, what the app says while it does it, and when it is done
const ASKS: Record<string, [string, string, string]> = {
  graph: ["Add a graph", "Adding a graph", "The graph is on the page."],
  clean: ["Make it cleaner", "Making the graph cleaner", "One line, and only what matters."],
  tabs: ["Add a tab for each stage", "Adding the tabs", "Every stage has its own tab."],
};
const TYPED = 1300, PRESSED = 1500, SENT = 1750, MADE = 3400; // the moments of an ask
const TO_TAB = 4500, TAB = 5500; // off to the Interview tab, and it is open
const QUESTIONS: [string, string[], number][] = [
  ["What is the lowest salary you would take?", ["£50k", "£70k", "£90k"], 2],
  ["Remote, hybrid or in the office?", ["Remote", "Hybrid", "In the office"], 1],
  ["Should it tailor your CV for each job?", ["Yes, for each one", "No, use it as it is"], 0],
];
// What the CV puts first for each job in mac-jobs.ts. Nothing is made up for a CV; what fits is moved to the top.
const FIRST = [
  "Booking apps", "Payments", "New products", "Booking apps", "Growth", "Leading teams", "Online shops", "Planning tools", "Simple design", "Raising money", "Payments",
  "Design tools", "Mobile apps", "Booking apps", "Planning tools", "Big platforms", "Online shops", "Payments", "Simple design", "Booking apps", "Saving time", "Live updates",
];
// The table over the week: how many are at each stage each morning, and which rows on screen move, to what, on which day
const WEEK = ["Tue", "Wed", "Thu", "Fri"];
const COUNTS = WEEK.map((_, d) => (d ? STAGES.map((s) => s[2][d]) : [FIFTY, 0, 0, 0]));
const MOVES: Record<number, [stage: number, day: number]> = { 0: [2, 1], 2: [1, 1], 4: [3, 2], 3: [2, 2], 6: [1, 3] };

// the table opens as it was, then each morning's mail moves it on: Wednesday, Thursday, Friday
const dayAt = (ms: number) => Math.min(3, Math.max(0, Math.floor((ms - 900) / 700) + 1));

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2);
// a press lasts a fifth of a second
const at = (ms: number, from: number | false) => from !== false && ms > from && ms < from + 200;
const part = (n: number, from: number, to: number) => clamp((n - from) / (to - from));

function Field({ label, value, select }: { label: string; value: string; select?: boolean }) {
  return (
    <div className="f">
      <span className="f-label">{label}</span>
      <span className="f-box">{value}{select ? <Icon id="i-chevron-down" className="f-caret" /> : <Icon id="i-check" className="f-tick" />}</span>
    </div>
  );
}
const Sent = () => <span className="applied"><span className="ok-dot"><Icon id="i-check" /></span>Your application has been submitted</span>;

// The pages after the first: three layouts in turn, each company with its own colour and its own questions
const OtherPage = memo(function OtherPage({ j, i }: { j: Job; i: number }) {
  const look = ["split", "stack", "steps"][i % 3];
  const [l1, v1, s1] = EXTRAS[i % EXTRAS.length];
  const [l2, v2, s2] = EXTRAS[(i + 3) % EXTRAS.length];
  return (
    <div className={`page look-${look}`} style={{ "--brand": j.colour } as React.CSSProperties}>
      <div className="post">
        <span className="post-logo" style={{ background: j.colour }}>{j.co.slice(0, 1)}</span>
        <div>
          <span className="post-co">{j.co}</span>
          <h4 className="post-role">{j.role}</h4>
          <p className="post-meta">{j.meta}</p>
        </div>
      </div>
      <div className="apply">
        <span className="apply-h">{look === "stack" ? "Quick apply" : look === "steps" ? "A few more questions" : "Apply for this job"}</span>
        {look === "steps" && <span className="apply-steps"><i className="on"></i><i className="on"></i><span>Step 2 of 2</span></span>}
        {look !== "steps" && <Field label="CV" value={`CV for ${j.co}.pdf`} />}
        {look !== "steps" && <Field label="Full name" value="John Doe" />}
        <Field label={l1} value={v1} select={s1} />
        {look !== "split" && <Field label={l2} value={v2} select={s2} />}
        {look === "split" && <div className="f"><span className="f-label">{j.q}</span><span className="f-radios"><span className="r on"><i></i>Yes</span><span className="r"><i></i>No</span></span></div>}
        {look === "steps" && <span className="f-check"><i><Icon id="i-check" /></i>I agree to be contacted about this role</span>}
        <div className="apply-end"><Sent /></div>
      </div>
    </div>
  );
});

// The first page, filled in while you watch. f runs from 0 to 1.
function FirstPage({ j, f, aim }: { j: Job; f: number; aim: boolean }) {
  const up = part(f, 0.08, 0.22);
  const name = part(f, 0.28, 0.42);
  const mail = part(f, 0.46, 0.64);
  const typed = (text: string, p: number) => text.slice(0, Math.round(p * text.length));
  const box = (on: boolean) => (on ? "f-box on" : "f-box");
  const sent = f >= 1;
  return (
    <div className="page look-split">
      <div className="post">
        <span className="post-logo" style={{ background: j.colour }}>{j.co.slice(0, 1)}</span>
        <div>
          <span className="post-co">{j.co}</span>
          <h4 className="post-role">{j.role}</h4>
          <p className="post-meta">{j.meta}</p>
        </div>
      </div>
      <div className="apply">
        <span className="apply-h">Apply for this job</span>
        <div className="f">
          <span className="f-label">CV</span>
          <span className={box(up > 0 && up < 1)} data-cur={aim && f < 0.24 ? "file" : undefined}>
            <Icon id="i-file" className="f-doc" />
            {up === 0 ? <span className="f-dim">Upload file</span> : <span>CV for {j.co}.pdf</span>}
            {up > 0 && up < 1 && <span className="f-dim f-end">{Math.round(up * 100)}%</span>}
            {up === 1 && <Icon id="i-check" className="f-tick" />}
            {up > 0 && up < 1 && <span className="f-load" style={{ transform: `scaleX(${up})` }}></span>}
          </span>
        </div>
        <div className="f">
          <span className="f-label">Full name</span>
          <span className={box(name > 0 && name < 1)} data-cur={aim && f >= 0.24 && f < 0.43 ? "name" : undefined}>{typed("John Doe", name)}{name > 0 && name < 1 && <span className="f-ins"></span>}{name === 1 && <Icon id="i-check" className="f-tick" />}</span>
        </div>
        <div className="f">
          <span className="f-label">Email</span>
          <span className={box(mail > 0 && mail < 1)} data-cur={aim && f >= 0.43 && f < 0.64 ? "mail" : undefined}>{typed("john.doe@mail.com", mail)}{mail > 0 && mail < 1 && <span className="f-ins"></span>}{mail === 1 && <Icon id="i-check" className="f-tick" />}</span>
        </div>
        <div className="f">
          <span className="f-label">{j.q}</span>
          <span className="f-radios"><span className={f > 0.73 ? "r on" : "r"}><i data-cur={aim && f >= 0.64 ? "yes" : undefined}></i>Yes</span><span className="r"><i></i>No</span></span>
        </div>
        <div className="apply-end">
          {sent ? <Sent /> : <span className="apply-btn">Submit application</span>}
        </div>
      </div>
    </div>
  );
}

// The CV being rewritten: the job's own words on the left, and on the right the part of the CV that fits them moves to
// the top. p runs from 0 to 1.
const DID = ["Led a payments team of six", "Grew sign-ups by a third", "Launched a booking app"];
function Tailor({ j, p }: { j: Job; p: number }) {
  const up = ease(part(p, 0.32, 0.6));
  const at = [up, 1 + up, 2 - 2 * up]; // where each line sits, in lines
  const [before, after] = j.copy.split("booking app");
  return (
    <div className="d-tailor">
      <p className="m-say">Tailoring your CV for {j.co}</p>
      <div>
        <div className="d-ad">
          <small>The job</small>
          <b>{j.role}</b>
          <p>{before}<mark className={p > 0.16 ? "on" : undefined}>booking app</mark>{after}</p>
        </div>
        <div className="d-paper">
          <b>John Doe</b>
          <small>Product manager</small>
          <div>{DID.map((line, i) => <p key={line} style={{ transform: `translateY(${(at[i] * 100).toFixed(1)}%)` }}><mark className={i === 2 && p > 0.24 ? "on" : undefined}>{line}</mark></p>)}</div>
          <i /><i /><i />
        </div>
      </div>
      <p className={p > 0.7 ? "d-ready on" : "d-ready"}><span className="ok-dot"><Icon id="i-check" /></span>CV for {j.co}.pdf</p>
    </div>
  );
}

// Beside the page while it works, as in the app: how many are done, the CV written for this job, and the last few sent
function Panel({ j, first, sent, here, of }: { j: Job; first: string; sent: number; here: number; of: number }) {
  const done = Math.round(sent);
  return (
    <div className="d-panel">
      <p className="d-back"><Glyph name="left" />{NAME}</p>
      <div className="d-card">
        <p><b>{done} applied</b><i><Icon id="i-pause" /></i></p>
        <p><small>{done < of ? `Job ${done + 1} of ${of}` : of === 1 ? "The first one is sent" : "All done"}</small></p>
        <span className="d-prog"><i style={{ transform: `scaleX(${(sent / of).toFixed(4)})` }}></i></span>
      </div>
      <p className="d-sub">CV for {j.co}</p>
      <div className="d-paper" key={j.co}>
        <b>John Doe</b>
        <small>Product manager</small>
        <p><mark className="on">{first}</mark></p>
        <i /><i /><i />
      </div>
      <div className="d-last">
        {JOBS.slice(Math.max(0, here - 4), here + (done >= 1 && here === 0 ? 1 : 0)).reverse().map((o) => (
          <p key={o.co}><i style={{ background: o.colour }}>{o.co.slice(0, 1)}</i><span>{o.co}</span><small>Applied</small></p>
        ))}
      </div>
    </div>
  );
}

// The answer: every job in one table, then whatever is asked for. at: how far into an ask the film is.
function Answer({ cut, ms, typed, press, tall }: { cut: string; ms: number; typed: string; press: boolean; tall: boolean }) {
  const day = cut === "table" ? dayAt(ms) : 3;
  const ask = ASKS[cut];
  const made = ms >= MADE;
  const table = cut === "table" || (cut === "graph" && !made);
  const w = tall ? 364 : 832;
  const grow = cut === "graph" ? part(ms, MADE, MADE + 1300) : 1;
  const away = cut === "clean" ? part(ms, MADE, MADE + 900) : 0;
  const tab = cut === "tabs" && ms >= TAB; // on the Interview tab
  const open = cut === "tabs" ? ease(part(ms, MADE, MADE + 500)) : 0;
  const clean = cut === "clean" ? part(ms, MADE + 500, MADE + 2300) : tab ? part(ms, TAB, TAB + 1500) : cut === "tabs" ? 1 : 0;
  const tabs = (on: string) => <p className="d-tabs"><span className={on === "All" ? "on" : undefined}>All <b>{FIFTY}</b></span>{[2, 1, 0, 3].map((s) => <span key={s} className={on === STAGES[s][0] ? "on" : undefined} data-cur={cut === "tabs" && ms >= TO_TAB && s === 2 ? "tab" : undefined}><i style={{ background: STAGES[s][1] }} />{STAGES[s][0]} <b>{COUNTS[day][s]}</b></span>)}</p>;
  return (
    <div className="d-answer">
      <div className="d-tools"><Glyph name="home" /><Glyph name="clock" /><Glyph name="bell" /><Glyph name="gear" /><Glyph name="plus" /><b><Icon id="i-play" />Run</b></div>
      <p className="d-title">{NAME}</p>
      {table && (
        <>
          {tabs("All")}
          <div className="d-table">
            <p><span>Job</span><span>Pay</span><span>CV</span><span>Stage</span><span>Last change</span></p>
            {JOBS.slice(0, tall ? 5 : 8).map((j, i) => {
              const moved = MOVES[i] && MOVES[i][1] <= day ? MOVES[i] : null;
              const [name, colour] = STAGES[moved ? moved[0] : 0];
              return (
                <p key={j.co}>
                  <span><i style={{ background: j.colour }}>{j.co.slice(0, 1)}</i><span><b>{j.co}</b><small>{j.role}</small></span></span>
                  <span>{j.meta.split(" · ")[2]}</span>
                  <span>CV for {j.co}</span>
                  <span className={moved ? "d-stage moved" : "d-stage"} key={name}><i style={{ background: colour }} />{name}</span>
                  <span>{(moved ? moved[1] : 0) === Math.max(1, day) ? "Today" : WEEK[moved ? moved[1] : 0]}</span>
                </p>
              );
            })}
          </div>
        </>
      )}
      {open > 0 && <div className="d-open" style={{ gridTemplateRows: `${open}fr`, opacity: open }}><div>{tabs(tab ? "Interview" : "All")}</div></div>}
      {!table && (
        <div className="d-graph">
          {cut !== "tabs" && away < 1 && <Columns w={w} h={tall ? 170 : 330} grow={grow} away={away} />}
          <Clean w={w} h={tall ? 130 : 250} p={clean} stage={tab ? 2 : undefined} few={open} />
        </div>
      )}
      <div className="d-tell">
        {ask && ms >= SENT && (
          <p className="d-band" key={made ? "made" : "making"}>
            {made ? <span className="ok-dot"><Icon id="i-check" /></span> : <i className="d-spin" />}
            <span><b>{made ? ask[2] : ask[1]}</b>{!made && <small>Changing it…</small>}</span>
            {made && <u>Undo</u>}
          </p>
        )}
        <p className="d-type">
          <span>{typed ? <>{typed}<i className="f-ins"></i></> : <em>Change what {NAME} does, or how this page looks</em>}</span>
          {typed ? <b className={press ? "press" : undefined}><Icon id="i-arrow-up" /></b> : <Glyph name="mic" />}
        </p>
      </div>
    </div>
  );
}

export function Film() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(false); // on screen now
  const [held, setHeld] = useState(false); // paused by hand
  const root = useRef<HTMLDivElement>(null);
  const [room, fit] = useFit();
  const screen = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const over = t >= TOTAL;

  // plays while it is on screen; someone who asked for less motion sees the end, and can press Replay
  useEffect(() => {
    const el = room.current;
    if (!el) return;
    let calm = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) queueMicrotask(() => setT(TOTAL));
    else calm = false;
    // each time it comes back on screen it starts again from the beginning
    let away = true;
    const io = new IntersectionObserver(([e]) => {
      const here = e.intersectionRatio >= 0.7;
      if (e.intersectionRatio < 0.2) away = true;
      if (here && away) { away = false; if (!calm) { setT(0); setHeld(false); } }
      setSeen(here);
    }, { threshold: [0, 0.2, 0.7] });
    io.observe(el);
    return () => io.disconnect();
  }, [room]);
  const run = seen && !held && !over;
  useEffect(() => {
    if (!run) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(80, now - last);
      last = now;
      setT((was) => Math.min(TOTAL, was + dt));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    queueMicrotask(() => setPlaying(true));
    return () => {
      cancelAnimationFrame(frame);
      setPlaying(false);
    };
  }, [run]);

  const [replay] = useState(() => () => { setHeld(false); setT(0); });
  const goTo = (step: number) => { setHeld(false); setT(STEP_AT[step]); };

  // where the film is
  let k = 0;
  let ms = t;
  while (k < CUTS.length - 1 && ms >= CUTS[k][1]) { ms -= CUTS[k][1]; k++; }
  const [cut, length] = CUTS[k];
  const p = clamp(ms / length);
  const sub = cut.startsWith("sub") || cut === "mail"; // the subtask is what is on screen
  const plan = ["when", "often", "set", "runs"].includes(cut);
  const q = cut === "q1" ? 0 : cut === "q2" ? 1 : cut === "q3" ? 2 : -1;
  // the third question takes a file: the CV is carried in from the left and dropped
  const cv = cut === "cv";
  const carry = cv ? ease(part(ms, 250, 1250)) : 0;
  const dropped = cv && ms > 1300;
  const web = cut === "fill" || cut === "check" || cut === "rest";
  const trial = cut === "tailor" || cut === "fill" || cut === "check"; // the one done while you watch
  const waiting = cut === "check" && ms < APPROVED;
  // each page rests in the middle for a moment, then gives way to the next: slow at first, then quick
  const raw = cut === "rest" ? 1 + ease(part(p, 0.04, 0.95)) * (JOBS.length - 2) : 0;
  const base = Math.floor(raw);
  const pos = Math.min(JOBS.length - 1, base + ease(part(raw - base, 0.2, 1)));

  // how far through the first application is
  // (0.8: everything is in, and nothing is sent yet)
  const f = cut === "fill" ? part(ms, 350, length - 250) * 0.8 : waiting ? 0.8 : 1;
  // how many are done in this run: the one you watched, then all fifty by the last page that goes by
  const sent = trial ? (cut === "check" ? part(ms, APPROVED, APPROVED + 400) : 0) : (Math.max(0, raw - 1) / (JOBS.length - 2)) * FIFTY;

  // the pointer goes to whatever is marked data-cur, a little after it is marked
  // what is asked for at the end: typed, sent, and there it is
  const asking = ASKS[cut];
  const asked = asking && ms < SENT ? asking[0].slice(0, Math.round(part(ms, 400, TYPED) * asking[0].length)) : "";
  const thought = Math.min(THOUGHTS.length - 1, Math.floor(ms / 1300));
  const clock = `${cut === "mail" ? "Wed" : cut === "table" ? WEEK[Math.max(1, dayAt(ms))] : asking ? "Fri" : cut === "rest" || sub ? "Tue" : "Mon"} ${cut === "mail" ? "8:00" : cut === "rest" ? "9:00" : "9:41"}`;
  const press = (cut === "type" && ms > 2850) || (q >= 0 && ms > 1000 && ms < 1180) || (cv && ms > 1150 && ms < 1320) || (!!asking && ms > PRESSED && ms < SENT) || at(ms, cut === "ready" && 2500) || at(ms, waiting && APPROVED - 200) || (cut === "stop" && [STOP.open, STOP.chosen, STOP.done, STOP.clock + 200].some((m) => at(ms, m - 200))) || at(ms, cut === "when" && 1300) || at(ms, cut === "often" && 2400) || at(ms, cut === "set" && 2200) || at(ms, cut === "tabs" && TAB - 200) || at(ms, cut === "sub" && ASK.press);
  const aim = cut === "fill" ? (f < 0.24 ? "file" : f < 0.43 ? "name" : f < 0.64 ? "mail" : "yes") : cut === "type" && ms < 2100 ? "line" : cut === "sub" ? (ms < ASK.typed ? "sub-line" : "sub-send") : cut === "stop" ? (ms <= STOP.open ? "count" : ms <= STOP.chosen ? "fifty" : ms < STOP.done ? "done" : "clock") : cut === "check" ? (waiting ? "check" : "") : cut === "tabs" ? (ms >= TO_TAB ? "tab" : "") : cut;
  const here = Math.min(JOBS.length - 1, Math.round(pos)); // the job in the middle now
  useEffect(() => {
    const scr = screen.current;
    const cur = cursor.current;
    const to = scr?.querySelector("[data-cur]");
    if (!aim || !scr || !cur || !to) return; // no aim while a window is still opening
    const a = scr.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    // a wide box is pointed at near its left, like a person would
    const x = (b.left - a.left + Math.min(b.width / 2, 110 * fit.s)) / fit.s;
    const y = (b.top - a.top + b.height / 2) / fit.s;
    cur.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }, [aim, fit]);

  const toggle = over ? replay : () => setHeld(!held);
  const note = over ? "Replay" : held ? "Play" : "Pause";

  return (
    <div className="mac-demo" ref={root} data-done={over ? "1" : undefined} data-playing={playing ? "1" : undefined}>
      <MacBook room={room} fit={fit} screen={screen} app="Daytone" clock={clock}>
        <AppWindow at={plan ? "Schedule" : undefined} task={cut === "type" ? undefined : NAME} note={waiting ? "Waiting for you" : trial ? "Job 1 of 1" : cut === "rest" ? `Job ${Math.min(FIFTY, Math.round(sent) + 1)} of ${FIFTY}` : k > 9 ? undefined : "Not set up yet"} live={web || cut === "tailor"} sub={cut === "sub" ? { name: "New subtask", on: true } : sub ? { name: SUB, on: true, live: cut === "mail" } : cut === "table" || asking ? { name: SUB, live: cut === "table" && dayAt(ms) < 3 } : undefined}>
          {cut === "type" && (
            <div className="m-in d-new">
              <Watch />
              <p className="m-say">What do you want to automate?</p>
              <p className="d-type">
                <span data-cur={ms < 2100 ? "line" : undefined}>{ms < 900 ? <em>Describe it in your own words</em> : <>{TASK.slice(0, Math.round(part(ms, 900, 2100) * TASK.length))}<i className="f-ins"></i></>}</span>
                {ms < 900 ? <Glyph name="mic" /> : <b className={press ? "press" : undefined} data-cur={ms >= 2100 ? "send" : undefined}><Icon id="i-arrow-up" /></b>}
              </p>
              <p className="d-ideas">{OTHERS.map((o) => <span key={o}>{o}</span>)}</p>
            </div>
          )}
          {cut === "think" && (
            <div className="m-in d-think">
              <Watch fast />
              <p key={thought}>{THOUGHTS[thought]}</p>
              <span><i /></span>
            </div>
          )}
          {q >= 0 && (
            <div className="m-in" key={cut}>
              <p className="d-back"><Glyph name="left" />Back</p>
              <p className="m-small">Question {q === 2 ? 4 : q + 1} of 4</p>
              <p className="m-say">{QUESTIONS[q][0]}</p>
              <ul className="m-opts">
                {QUESTIONS[q][1].map((o, i) => {
                  const right = i === QUESTIONS[q][2];
                  return <li key={o} className={right && ms > 1000 ? "on" : undefined} data-cur={right ? "opt" : undefined}>{o}</li>;
                })}
              </ul>
              <p className="d-own"><em>Or say it your own way</em><Glyph name="mic" /></p>
            </div>
          )}
          {cv && (
            <div className="m-in" key="cv">
              <p className="d-back"><Glyph name="left" />Back</p>
              <p className="m-small">Question 3 of 4</p>
              <p className="m-say">Which CV should it use?</p>
              <div className={dropped ? "m-drop got" : carry > 0.6 ? "m-drop over" : "m-drop"} data-cur="drop">
                {dropped ? (
                  <p className="m-cv"><span className="m-pdf">PDF</span><span><b>John Doe CV.pdf</b><small>2 pages</small></span><span className="m-cv-ok"><Icon id="i-check" /></span></p>
                ) : (
                  <>
                    <Icon id="i-file" className="m-drop-icon" />
                    <p>Drop your CV here, or <u>choose a file</u></p>
                    {carry > 0 && <p className="m-cv m-carry" style={{ opacity: Math.min(1, carry * 3), transform: `translate(${((1 - carry) * -300).toFixed(1)}px, ${((1 - carry) * 140).toFixed(1)}px) rotate(${((1 - carry) * -6).toFixed(2)}deg)` }}><span className="m-pdf">PDF</span><span><b>John Doe CV.pdf</b></span></p>}
                  </>
                )}
              </div>
            </div>
          )}
          {cut === "ready" && <Ready press={press} />}
          {cut === "stop" && <Stop ms={ms} name={NAME} />}
          {cut === "tailor" && <Tailor j={JOBS[0]} p={p} />}
          {web && (
            <div className={waiting ? "d-run wait" : "d-run"}>
              <div className="d-web">
                <p className="d-url"><Icon id="i-lock" />careers.{JOBS[here].host}</p>
                <div>
                  {JOBS.map((j, i) => (trial ? i > 0 : i < base || i > base + 1) ? null : (
                    <div key={j.co} className="d-sheet" style={{ transform: `translateX(${((i - pos) * 100).toFixed(2)}%)` }}>
                      {i === 0 ? <FirstPage j={j} f={f} aim={cut === "fill"} /> : <OtherPage j={j} i={i} />}
                    </div>
                  ))}
                </div>
              </div>
              {waiting ? <div className="d-panel"><Check j={JOBS[0]} press={press} /></div> : <Panel j={JOBS[here]} first={FIRST[here]} sent={sent} here={here} of={trial ? 1 : FIFTY} />}
            </div>
          )}
          {cut === "sub" && <AskSub ms={ms} name={NAME} press={press} />}
          {cut === "subthink" && <div className="m-in d-think"><Watch fast /><p>{THOUGHTS[1]}</p><span><i /></span></div>}
          {cut === "subset" && <SubSet name={NAME} />}
          {cut === "mail" && <Mail ms={ms} name={NAME} />}
          {(cut === "table" || !!asking) && <Answer cut={cut} ms={ms} typed={asked} press={press} tall={fit.tall} />}
          {plan && <Schedule key={cut} cut={cut} ms={ms} name={NAME} press={press} />}
        </AppWindow>
        <div className="m-island" data-mode="idle"></div>

                <div className={["m-cursor", press && "press", cut === "fill" && "auto", (cut === "tailor" || cut === "rest" || cut === "table" || (!!asking && !(cut === "tabs" && ms >= TO_TAB)) || (cut === "check" && !waiting) || cut === "think" || cut === "runs" || (sub && cut !== "sub")) && "off"].filter(Boolean).join(" ")} ref={cursor} aria-hidden="true">
                  <svg viewBox="0 0 20 26"><path d="M2 1.500v18.200l4.400-4.200 2.900 6.900 3.300-1.400-2.900-6.700h6.100z" fill="#000" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" /></svg>
                  {/* the logo rides with the pointer when Daytone is the one moving it */}
                  <span><img src="/daytone/mark-on-dark.svg" alt="" /></span>
                </div>
        {/* a tap anywhere on the screen pauses it, and the next one plays on */}
        <button type="button" className={held && !over ? "m-tap held" : "m-tap"} onClick={toggle} aria-label={note}><Icon id="i-pause" /></button>
      </MacBook>
      <div className="mac-keys">
        <button type="button" className="mac-play" onClick={toggle} aria-label={note} title={note}>
          <Icon id={over ? "i-replay" : held ? "i-play" : "i-pause"} />
        </button>
        <div className="mac-track">
          <i><b style={{ transform: `scaleX(${t / TOTAL})` }}></b></i>
          <input type="range" min={0} max={TOTAL} step={100} value={Math.round(t)} onChange={(e) => { setHeld(false); setT(Number(e.target.value)); }} aria-label="Where the film is" aria-valuetext={PARTS[CUTS[k][2]]} />
          {PARTS.map((s, i) => (
            <button key={s} type="button" className={t >= STEP_AT[i] ? "past" : undefined} style={{ left: `${(STEP_AT[i] / TOTAL) * 100}%` }} onClick={() => goTo(i)} aria-label={`Go to: ${s}`}>
              <span>{s}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
