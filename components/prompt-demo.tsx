"use client";

import { useEffect, useRef, useState } from "react";

const EXAMPLES = [
  "Sort my inbox each morning",
  "Chase late invoices",
  "Add new leads to my sheet",
  "Track these prices every day",
  "Reply to new reviews",
  "Reorder the groceries",
  "Book a court when one opens",
  "Unsubscribe me from newsletters",
  "Post this update to three places",
  "Update my product listings",
];

// The signature element: the box you tell it a task in, typing example tasks one after another.
// It rests while off screen or in a hidden tab, and stays still for people who ask for less motion.
export function PromptDemo() {
  const [text, setText] = useState(EXAMPLES[0]);
  const [pressed, setPressed] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let timer: number | undefined;
    let running = false;
    let onScreen = true;
    const wait = (fn: () => void, ms: number) => {
      timer = window.setTimeout(fn, ms);
    };

    const type = (task: string, at: number) => {
      setText(task.slice(0, at));
      if (at < task.length) {
        // slow, slightly uneven, a longer beat after a space
        const beat = 62 + Math.random() * 58 + (task.charAt(at - 1) === " " ? 70 : 0);
        wait(() => type(task, at + 1), beat);
      } else {
        wait(leave, 2400);
      }
    };
    // Pressing send clears the line at once, so the cursor is back at the start before the next task is typed.
    const leave = () => {
      setPressed(true);
      wait(() => {
        setPressed(false);
        setText("");
        wait(next, 620);
      }, 180);
    };
    const next = () => {
      index = (index + 1) % EXAMPLES.length;
      type(EXAMPLES[index], 1);
    };
    const start = () => {
      if (running) return;
      running = true;
      // the first example is already on the page: hold it, then carry on
      wait(leave, 2600);
    };
    const stop = () => {
      if (!running) return;
      window.clearTimeout(timer);
      running = false;
      setPressed(false);
      setText(EXAMPLES[index]);
    };
    const sync = () => {
      if (onScreen && !document.hidden) start();
      else stop();
    };

    const watcher = new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
      sync();
    });
    if (box.current) watcher.observe(box.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      watcher.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="prompt rise" style={{ "--d": "230ms" } as React.CSSProperties} ref={box}>
      <div className="sr-only">
        <p>Things you can ask it to do:</p>
        <ul>
          {EXAMPLES.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      </div>
      <div className="prompt-box" aria-hidden="true">
        <span className="typed-line">
          <span className="typed">{text}</span>
          <span className="caret"></span>
        </span>
        <span className={pressed ? "send press" : "send"}>
          <svg className="icon">
            <use href="#i-arrow-up" />
          </svg>
        </span>
      </div>
    </div>
  );
}
