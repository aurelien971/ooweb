"use client";

import { memo, useEffect, useRef, useState } from "react";
import { EXTRAS, JOBS, type Job } from "./mac-jobs";

// How it works, as a short film on a Mac. One task is played through from start to finish: it asks what to
// automate, the sentence is typed, three questions are answered and a CV is dropped in, the first application is filled in, others go
// by, and a curve says how much time that saved. The island at the top of the screen is a plain black notch until
// there is something to show: the count to fifty while the pages go by, then the time saved. It starts by itself
// when it comes on screen, pauses when it leaves, and can be paused, replayed, or moved to any of the three parts
// from the bar underneath.
//
// Everything shown is worked out from one number, `t` (milliseconds into the film), so any moment can be
// jumped to. The root carries data-done / data-playing, which components/tour.tsx reads to know when to offer
// the Next button.

const CUTS: [name: string, ms: number, step: 0 | 1 | 2][] = [
  ["type", 3000, 0],
  ["ask", 2000, 1],
  ["q1", 2300, 1],
  ["q2", 2000, 1],
  ["q3", 2000, 1],
  ["q4", 3000, 1],
  ["done", 1300, 1],
  ["watch", 1800, 2],
  ["fill", 5600, 2],
  ["rest", 5200, 2],
  ["saved", 2600, 2],
];
const TOTAL = CUTS.reduce((a, c) => a + c[1], 0);
const PARTS = ["The task", "The questions", "The work"];
const FIFTY = 50; // how many it applies to; only the pages in mac-jobs.ts are shown going by
const STEP_MS = [0, 1, 2].map((s) => CUTS.filter((c) => c[2] === s).reduce((a, c) => a + c[1], 0));
const STEP_AT = [0, STEP_MS[0], STEP_MS[0] + STEP_MS[1]];
// By hand an application takes about nine and a half minutes, so fifty take 7.94 hours. Done in 36 minutes
// (0.6 of an hour), that is 7.34 hours saved.
const MINUTES = 36;
const SAVED = 7.34;
const TASK = "Apply for jobs for me";
const QUESTIONS: [string, string[], number][] = [
  ["What is the lowest salary you would take?", ["£50k", "£70k", "£90k", "Type an amount"], 2],
  ["Remote, hybrid or in the office?", ["Remote", "Hybrid", "In the office", "Any"], 1],
  ["Which cities?", ["London", "Manchester", "Edinburgh", "Anywhere"], 0],
];

// the Mac's screen is laid out at one fixed size and scaled to fit, so it always looks the same; phones get
// a narrower, taller one
const WIDE = { w: 1080, h: 640 };
const TALL = { w: 430, h: 560 };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2);
const part = (n: number, from: number, to: number) => clamp((n - from) / (to - from));

function Icon({ id, className }: { id: string; className?: string }) {
  return <svg className={className ? `icon ${className}` : "icon"} aria-hidden="true"><use href={`#${id}`} /></svg>;
}

const Lights = () => <span className="lights"><i></i><i></i><i></i></span>;

const MenuBar = memo(function MenuBar({ app }: { app: string }) {
  return (
    <div className="m-bar">
      <svg className="m-apple" viewBox="0 0 24 24"><use href="#i-apple" /></svg>
      <b>{app}</b>
      <span>File</span><span>Edit</span><span>View</span>
      <span className="m-right">
        <svg className="m-batt" viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity="0.5" /><rect x="2" y="2" width="15" height="8" rx="1.8" fill="currentColor" /><path d="M23 4v4c.9-.3 1.5-1.1 1.5-2S23.900 4.300 23 4z" fill="currentColor" opacity="0.5" /></svg>
        <svg className="m-wifi" viewBox="0 0 18 13"><path d="M9 12.200 6.700 9.800a3.200 3.200 0 0 1 4.600 0zM4.600 7.700a6.200 6.200 0 0 1 8.800 0M2 5a9.900 9.900 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span>Tue 9:41</span>
      </span>
    </div>
  );
});

const DOCK: [string, string][] = [
  ["finder", "Finder"], ["safari", "Safari"], ["mail", "Mail"], ["messages", "Messages"], ["photos", "Photos"],
  ["maps", "Maps"], ["notes", "Notes"], ["reminders", "Reminders"], ["numbers", "Numbers"], ["pages", "Pages"], ["music", "Music"],
];
const Dock = memo(function Dock({ browser, tall }: { browser: boolean; tall: boolean }) {
  return (
    <div className="m-dock">
      {(tall ? DOCK.slice(0, 6) : DOCK).map(([file, name]) => (
        <span key={file} className={file === "finder" || (file === "safari" && browser) ? "open" : undefined}>
          <img src={`/assets/apps/${file}.png`} alt="" title={name} />
        </span>
      ))}
      <i></i>
      <span className="open own"><img src="/assets/mark-dark.svg" alt="" /></span>
    </div>
  );
});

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
          {look !== "stack" && <p className="post-copy">{j.copy}</p>}
        </div>
      </div>
      <div className="apply">
        <span className="apply-h">{look === "stack" ? "Quick apply" : look === "steps" ? "A few more questions" : "Apply for this job"}</span>
        {look === "steps" && <span className="apply-steps"><i className="on"></i><i className="on"></i><span>Step 2 of 2</span></span>}
        {look !== "steps" && <Field label="Résumé" value="John_Doe_CV.pdf" />}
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
function FirstPage({ j, f }: { j: Job; f: number }) {
  const up = part(f, 0.08, 0.22);
  const name = part(f, 0.28, 0.42);
  const mail = part(f, 0.46, 0.64);
  const typed = (text: string, p: number) => text.slice(0, Math.round(p * text.length));
  const box = (on: boolean) => (on ? "f-box on" : "f-box");
  const sent = f > 0.86;
  return (
    <div className="page look-split">
      <div className="post">
        <span className="post-logo" style={{ background: j.colour }}>{j.co.slice(0, 1)}</span>
        <div>
          <span className="post-co">{j.co}</span>
          <h4 className="post-role">{j.role}</h4>
          <p className="post-meta">{j.meta}</p>
          <p className="post-copy">{j.copy}</p>
        </div>
      </div>
      <div className="apply">
        <span className="apply-h">Apply for this job</span>
        <div className="f">
          <span className="f-label">Résumé</span>
          <span className={box(up > 0 && up < 1)} data-cur={f < 0.24 ? "file" : undefined}>
            <Icon id="i-file" className="f-doc" />
            {up === 0 ? <span className="f-dim">Upload file</span> : <span>John_Doe_CV.pdf</span>}
            {up > 0 && up < 1 && <span className="f-dim f-end">{Math.round(up * 100)}%</span>}
            {up === 1 && <Icon id="i-check" className="f-tick" />}
            {up > 0 && up < 1 && <span className="f-load" style={{ transform: `scaleX(${up})` }}></span>}
          </span>
        </div>
        <div className="f">
          <span className="f-label">Full name</span>
          <span className={box(name > 0 && name < 1)} data-cur={f >= 0.24 && f < 0.43 ? "name" : undefined}>{typed("John Doe", name)}{name > 0 && name < 1 && <span className="f-ins"></span>}{name === 1 && <Icon id="i-check" className="f-tick" />}</span>
        </div>
        <div className="f">
          <span className="f-label">Email</span>
          <span className={box(mail > 0 && mail < 1)} data-cur={f >= 0.43 && f < 0.64 ? "mail" : undefined}>{typed("john.doe@mail.com", mail)}{mail > 0 && mail < 1 && <span className="f-ins"></span>}{mail === 1 && <Icon id="i-check" className="f-tick" />}</span>
        </div>
        <div className="f">
          <span className="f-label">{j.q}</span>
          <span className="f-radios"><span className={f > 0.73 ? "r on" : "r"}><i data-cur={f >= 0.64 && f < 0.75 ? "yes" : undefined}></i>Yes</span><span className="r"><i></i>No</span></span>
        </div>
        <div className="apply-end">
          {sent ? <Sent /> : <span className={f > 0.82 ? "apply-btn press" : "apply-btn"} data-cur={f >= 0.75 ? "submit" : undefined}>Submit application</span>}
        </div>
      </div>
    </div>
  );
}

// A browser window. d is how far it is from the middle: 0 in the middle, -1 gone by to the left, 1 up next.
function Browser({ j, d, open, near, children }: { j: Job; d: number; open: number; near: number; children: React.ReactNode }) {
  const far = Math.abs(d);
  const size = (0.9 + 0.1 * open) * (1 - 0.1 * near) * (1 - 0.08 * Math.min(1, far));
  const style = {
    opacity: open * (far < 0.5 ? 1 : near),
    transform: `translate(-50%, -50%) translateX(${(d * 84).toFixed(2)}%) translateY(${((1 - open) * 26).toFixed(1)}px) scale(${size.toFixed(4)})`,
    zIndex: far < 0.5 ? 3 : 2,
  };
  return (
    <div className="m-win m-web" style={style}>
      <div className="m-top">
        <Lights />
        <span className="m-url"><Icon id="i-lock" />careers.{j.host}</span>
      </div>
      {/* the window itself stays solid glass; only what is in it dims to the sides */}
      <div className="m-page" style={{ opacity: 1 - 0.55 * Math.min(1, far) }}>{children}</div>
    </div>
  );
}

// The island. `sent` of FIFTY while it works; a ring that closes, and the hours gained, once it is done.
function Island({ mode, sent, gained }: { mode: "idle" | "work" | "gain"; sent: number; gained: number }) {
  return (
    <div className="m-island" data-mode={mode}>
      {mode === "work" && (
        <p key="work">
          <img src="/assets/mark-dark.svg" alt="" />
          <span className="m-prog"><i style={{ transform: `scaleX(${(sent / FIFTY).toFixed(4)})` }}></i></span>
          <b>{Math.round(sent)}<small>/{FIFTY}</small></b>
        </p>
      )}
      {mode === "gain" && (
        <p key="gain">
          <svg className={gained >= 1 ? "m-ring full" : "m-ring"} viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9.500" />
            <circle cx="12" cy="12" r="9.500" pathLength={1} strokeDasharray={`${gained.toFixed(4)} 2`} opacity={gained > 0 ? 1 : 0} />
            <path d="m8 12.300 2.800 2.800L16 9.600" />
          </svg>
          <b>+{Math.floor(SAVED * gained)}<small>hours</small></b>
        </p>
      )}
    </div>
  );
}

// How much time it saved. A point of light shoots along the curve with a tail behind it, and leaves a thin,
// softly glowing line. p runs from 0 to 1 as it flies; `after` from 0 to 1 once it has landed, as the tail fades.
const LINE = "M4 206C190 203 300 168 392 104S540 12 636 12";
const TAIL: [length: number, width: number, light: number][] = [[0.34, 2, 0.35], [0.2, 2.6, 0.5], [0.09, 3.4, 0.8]];
function Saved({ p, after, replay }: { p: number; after: number; replay: () => void }) {
  const tip = Math.min(p, 0.998); // a point at the very end of a path is not drawn
  // a piece of the curve, from one point to another (both 0 to 1)
  const piece = (from: number, to: number) => ({
    d: LINE, fill: "none", stroke: "#fff", strokeLinecap: "round" as const, pathLength: 1,
    strokeDasharray: `${Math.max(0.0001, to - from).toFixed(4)} 2`, strokeDashoffset: (-from).toFixed(4),
  });
  return (
    <div className="m-win m-saved">
      <p className="m-saved-a">You just saved</p>
      <p className="m-saved-b">{(SAVED * p).toFixed(2)} hours</p>
      <p className="m-saved-a">in {MINUTES} minutes</p>
      <svg className="m-curve" viewBox="0 0 640 214" aria-hidden="true">
        {p > 0 && (
          <>
            <path {...piece(0, p)} className="m-glow" strokeWidth="5" opacity="0.3" />
            <path {...piece(0, p)} strokeWidth="1.6" opacity="0.9" />
            {after < 1 && TAIL.map(([length, width, light]) => (
              <path key={length} {...piece(Math.max(0, p - length * (1 - after)), p)} className="m-tail" strokeWidth={width} opacity={light * (1 - after)} />
            ))}
            <path {...piece(tip, tip)} className="m-glow" strokeWidth={26 - 6 * after} opacity={0.75 - 0.35 * after} />
            <path {...piece(tip, tip)} strokeWidth="7" />
          </>
        )}
      </svg>
      <button type="button" className="m-replay" onClick={replay}><Icon id="i-replay" />Replay</button>
    </div>
  );
}

export function MacDemo() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(false); // on screen now
  const [held, setHeld] = useState(false); // paused by hand
  const [fit, setFit] = useState({ s: 1, tall: false });
  const root = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const over = t >= TOTAL;

  // the Mac is as large as the space allows
  useEffect(() => {
    const box = room.current;
    if (!box) return;
    const size = () => {
      const tall = box.clientWidth < 620;
      const { w, h } = tall ? TALL : WIDE;
      // 24 for the bezel, 16 for the base, and the base sticks out on both sides
      const s = Math.min(1.3, box.clientWidth / ((w + 24) * (tall ? 1 : 1.09)), box.clientHeight / (h + 24 + 16));
      setFit({ s: Math.max(0.3, s), tall });
    };
    const watch = new ResizeObserver(size);
    watch.observe(box);
    return () => watch.disconnect();
  }, []);

  // plays while it is on screen; someone who asked for less motion sees the end, and can press Replay
  useEffect(() => {
    const el = room.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) queueMicrotask(() => setT(TOTAL));
    const io = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio >= 0.7), { threshold: [0, 0.7] });
    io.observe(el);
    return () => io.disconnect();
  }, []);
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
  const q = cut === "q1" ? 0 : cut === "q2" ? 1 : cut === "q3" ? 2 : -1;
  // the last question takes a file: the CV is carried in from the left and dropped
  const cv = cut === "q4";
  const carry = cv ? ease(part(ms, 250, 1250)) : 0;
  const dropped = cv && ms > 1300;
  const web = cut === "fill" || cut === "rest";
  const open = cut === "fill" ? ease(part(ms, 0, 450)) : 1;
  const near = cut === "rest" ? ease(part(ms, 0, 500)) : 0;
  // each page rests in the middle for a moment, then gives way to the next: slow at first, then quick
  const raw = cut === "rest" ? ease(part(p, 0.04, 0.97)) * (JOBS.length - 1) : 0;
  const base = Math.floor(raw);
  const pos = Math.min(JOBS.length - 1, base + ease(part(raw - base, 0.2, 1)));

  // the curve and the ring in the island move together
  const fly = cut === "saved" ? ease(part(ms, 350, 1300)) : 0;

  // how far through the first application is
  const f = cut === "fill" ? part(ms, 350, length - 250) : 1;
  // how many are done: one once the first is sent, all fifty by the last page that goes by
  const sent = cut === "fill" ? part(f, 0.86, 0.92) : 1 + (raw / (JOBS.length - 1)) * (FIFTY - 1);

  // the pointer goes to whatever is marked data-cur, a little after it is marked
  const press = (cut === "type" && ms > 2650) || (cut === "ask" && ms > 1600) || (q >= 0 && ms > 1000 && ms < 1180) || (cv && ms > 1150 && ms < 1320) || (cut === "watch" && ms > 1400) || (cut === "fill" && f > 0.82 && f < 0.86);
  const aim = cut === "fill" ? (ms < 470 ? "" : f < 0.24 ? "file" : f < 0.43 ? "name" : f < 0.64 ? "mail" : f < 0.75 ? "yes" : "submit") : cut === "type" && ms < 2000 ? "line" : cut;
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

  const { w, h } = fit.tall ? TALL : WIDE;
  const note = over ? "Replay" : held ? "Play" : "Pause";

  return (
    <div className="mac-demo" ref={root} data-done={over ? "1" : undefined} data-playing={playing ? "1" : undefined}>
      <div className="mac-room" ref={room}>
        <div className="mac-size" style={{ width: (w + 24) * fit.s, height: (h + 40) * fit.s }}>
          <div className={fit.tall ? "mac tall" : "mac"} style={{ width: w + 24, transform: `scale(${fit.s})` }}>
            <div className="mac-lid">
              <div className="mac-screen" ref={screen} style={{ width: w, height: h }}>
                <img className="m-wall" src="/assets/space/galaxy.jpg" alt="" />
                <MenuBar app={web ? "Safari" : "onlyonce"} />

                {!web && cut !== "saved" && (
                  <div className="m-win m-app">
                    <div className="m-top"><Lights /><span className="m-name">onlyonce</span></div>
                    <div className="m-in" key={cut}>
                      {cut === "type" && (
                        <>
                          <p className="m-say">What would you like to automate?</p>
                          <p className="m-line">
                            <span data-cur={ms < 2000 ? "line" : undefined}>{TASK.slice(0, Math.round(part(ms, 900, 1950) * TASK.length))}<i className="f-ins"></i></span>
                            <b className={press ? "press" : undefined} data-cur={ms >= 2000 ? "send" : undefined}><Icon id="i-arrow-up" /></b>
                          </p>
                        </>
                      )}
                      {cut === "ask" && (
                        <>
                          <p className="m-say">I need 4 answers from you.</p>
                          <span className={press ? "m-start press" : "m-start"} data-cur="start">Start</span>
                        </>
                      )}
                      {q >= 0 && (
                        <>
                          <p className="m-small">Question {q + 1} of 4</p>
                          <p className="m-say">{QUESTIONS[q][0]}</p>
                          <ul className="m-opts">
                            {QUESTIONS[q][1].map((o, i) => {
                              const right = i === QUESTIONS[q][2];
                              return <li key={o} className={right && ms > 1000 ? "on" : undefined} data-cur={right ? "opt" : undefined}><i></i>{o}</li>;
                            })}
                          </ul>
                        </>
                      )}
                      {cv && (
                        <>
                          <p className="m-small">Question 4 of 4</p>
                          <p className="m-say">Which CV should I use?</p>
                          <div className={dropped ? "m-drop got" : carry > 0.6 ? "m-drop over" : "m-drop"} data-cur="drop">
                            {dropped ? (
                              <p className="m-cv"><span className="m-pdf">PDF</span><span><b>John Doe CV.pdf</b><small>Used for every application</small></span><span className="m-cv-ok"><Icon id="i-check" /></span></p>
                            ) : (
                              <>
                                <Icon id="i-file" className="m-drop-icon" />
                                <p>Drop your CV here, or <u>choose a file</u></p>
                                {carry > 0 && <p className="m-cv m-carry" style={{ opacity: Math.min(1, carry * 3), transform: `translate(${((1 - carry) * -300).toFixed(1)}px, ${((1 - carry) * 140).toFixed(1)}px) rotate(${((1 - carry) * -6).toFixed(2)}deg)` }}><span className="m-pdf">PDF</span><span><b>John Doe CV.pdf</b></span></p>}
                              </>
                            )}
                          </div>
                        </>
                      )}
                      {cut === "done" && (
                        <>
                          <span className="m-tick"><Icon id="i-check" /></span>
                          <p className="m-say">That’s all I need from you.</p>
                        </>
                      )}
                      {cut === "watch" && (
                        <>
                          <p className="m-say">Now watch me do it once.</p>
                          <span className={press ? "m-start press" : "m-start"} data-cur="start"><Icon id="i-play" />Start task</span>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {web && (
                  <>
                    {JOBS.map((j, i) => {
                      if (cut === "fill" ? i > 0 : i < base - 1 || i > base + 2) return null;
                      return (
                        <Browser key={j.co} j={j} d={i - pos} open={open} near={near}>
                          {i === 0 ? <FirstPage j={j} f={f} /> : <OtherPage j={j} i={i} />}
                        </Browser>
                      );
                    })}
                  </>
                )}

                {cut === "saved" && <Saved p={fly} after={part(ms, 1300, 1800)} replay={replay} />}

                <Island mode={web ? "work" : cut === "saved" ? "gain" : "idle"} sent={sent} gained={fly} />

                <Dock browser={web || cut === "saved"} tall={fit.tall} />
                <div className={["m-cursor", press && "press", cut === "fill" && "auto", (cut === "rest" || cut === "saved" || cut === "done") && "off"].filter(Boolean).join(" ")} ref={cursor} aria-hidden="true">
                  <svg viewBox="0 0 20 26"><path d="M2 1.500v18.200l4.400-4.200 2.900 6.900 3.300-1.400-2.900-6.700h6.100z" fill="#000" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" /></svg>
                  {/* the logo rides with the pointer when onlyonce is the one moving it */}
                  <span><img src="/assets/mark-dark.svg" alt="" /></span>
                </div>
              </div>
            </div>
            <div className="mac-base"><i></i></div>
          </div>
        </div>
      </div>
      <div className="mac-keys">
        <button type="button" className="mac-play" onClick={over ? replay : () => setHeld(!held)} aria-label={note} title={note}>
          <Icon id={over ? "i-replay" : held ? "i-play" : "i-pause"} />
        </button>
        <div className="mac-track">
          {PARTS.map((s, i) => (
            <button key={s} type="button" style={{ flexGrow: STEP_MS[i] }} onClick={() => goTo(i)} aria-label={`Go to: ${s}`} title={s}>
              <i><b style={{ transform: `scaleX(${clamp((t - STEP_AT[i]) / STEP_MS[i])})` }}></b></i>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
