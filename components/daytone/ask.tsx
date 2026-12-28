"use client";

import { useEffect, useRef, useState } from "react";

// The same answer, asked for three ways: a list becomes a chart, then a pie chart, then a table of customers saved
// as a file. It starts when it comes on screen, rests when it is off, and shows the last picture, still, to anyone
// who has asked for less movement.
const LINES = ["", "Make it a chart.", "Make it a pie chart.", "Turn it into a CRM and put it in my Downloads folder."];
const FOUND: [string, number][] = [["Friends", 42], ["Instagram", 28], ["Google", 18], ["Walked in", 12]];
const PEOPLE = [
  ["Maya Brooks", "Friends", "Call her on Monday"],
  ["Tom Reilly", "Instagram", "Send him a price"],
  ["Priya Shah", "Google", "Say thank you"],
  ["Leo Martin", "Walked in", "Book him in"],
];
const ROUND = 2 * Math.PI * 50;
const SLICES = FOUND.map(([name, n], i) => {
  const before = FOUND.slice(0, i).reduce((sum, [, m]) => sum + m, 0);
  return { name, long: (ROUND * n) / 100, from: (ROUND * before) / 100 };
});

const STILL = { step: 3, typed: LINES[3], typing: false, saved: true };
const START = { step: 0, typed: "", typing: true, saved: false };

export function Ask() {
  const box = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(START);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let seen = false;
    const later = (ms: number, next: () => void) => { timer = window.setTimeout(next, ms); };

    const show = (step: number) => {
      setNow({ step, typed: LINES[step], typing: step === 0, saved: false });
      if (step < 3) return later(step === 0 ? 1600 : 2600, () => type(step, 0));
      later(1500, () => {
        setNow({ ...STILL });
        later(5000, () => show(0));
      });
    };
    const type = (step: number, n: number) => {
      const line = LINES[step + 1];
      setNow({ step, typed: line.slice(0, n), typing: true, saved: false });
      if (n < line.length) later(48, () => type(step, n + 1));
      else later(450, () => show(step + 1));
    };
    const set = () => {
      window.clearTimeout(timer);
      if (calm.matches) setNow(STILL);
      else if (seen) show(0);
    };

    const watch = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; set(); }, { threshold: 0.4 });
    if (box.current) watch.observe(box.current);
    calm.addEventListener("change", set);
    return () => {
      window.clearTimeout(timer);
      watch.disconnect();
      calm.removeEventListener("change", set);
    };
  }, []);

  const on = (step: number) => `look${now.step === step ? " on" : ""}`;

  return (
    <div ref={box} className="ask">
      <p className="sr-only">
        A list of where customers came from turns into a chart, then a pie chart, then a table of customers saved in the Downloads folder.
      </p>
      <div aria-hidden="true">
        <div className="typed"><span>{now.typed}<i className={now.typing ? "caret" : "caret off"} /></span></div>
        <div className="looks">
          <div className={on(0)}>
            <div className="list">{FOUND.map(([name, n]) => <div key={name}><span>{name}</span><span>{n} customers</span></div>)}</div>
          </div>
          <div className={on(1)}>
            <div className="bars">
              {FOUND.map(([name, n]) => (
                <div key={name}><span>{n}</span><b style={{ "--tall": n / 42 } as React.CSSProperties}><i /></b><span>{name}</span></div>
              ))}
            </div>
          </div>
          <div className={on(2)}>
            <div className="pie">
              <svg viewBox="-101 -101 202 202">
                {SLICES.map((s) => (
                  <circle key={s.name} r="50" strokeDasharray={`${(s.long + 0.4).toFixed(2)} ${ROUND.toFixed(2)}`} strokeDashoffset={(-s.from).toFixed(2)} />
                ))}
                <circle className="lid" r="50" strokeDasharray="315 700" />
              </svg>
              <div>{FOUND.map(([name, n]) => <span key={name}><i />{name}, {n}</span>)}</div>
            </div>
          </div>
          <div className={on(3)}>
            <div className="crm">
              <div className="table">
                <div className="head"><span>Name</span><span>Found me through</span><span>What to do next</span></div>
                {PEOPLE.map((row) => <div key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}
              </div>
              <div className={now.saved ? "saved on" : "saved"}>
                <svg viewBox="0 0 64 52" width="38" height="31">
                  <path className="folder" d="M6 0h16q3 0 5 2.5l3 3.5h28q6 0 6 6v34q0 6-6 6H6q-6 0-6-6V6Q0 0 6 0z" />
                  <path d="M32 18v18M24 29l8 8 8-8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Customers is in my Downloads.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
