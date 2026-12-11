"use client";

import { useEffect, useState } from "react";

// The homepage as a tour, for people who would rather press a button than scroll.
//
// "Next", at the bottom middle, moves to the next section and plays it: a section that follows the scroll is
// scrolled through at a set pace, so its words light up by themselves. The button is away while that happens
// and fades in once there is nothing left to wait for. Scrolling by hand works as ever: it takes over from the
// tour at once, and the button comes back when the page is at rest.
//
// The arrows at the bottom right move a section at a time, or all the way, and are always there, so nobody is
// ever kept waiting.
//
// The examples wheel can be taken hold of with the mouse and spun; a finger or trackpad does it by scrolling.
//
// This also brings in the parts of the last three sections when each arrives (data-in, and data-apps for the
// second half of "Compatible with every model"); the fades themselves are in globals.css.

type Scene = { el: HTMLElement; from: number; to: number; ms: number };

// how far into its scroll each section starts and ends, and how long it plays for
const PLAY: [string, number, number, number][] = [
  ["until", 0.05, 0.86, 2300],
  ["tiers", 0.02, 0.92, 3400],
  ["wheel-sec", 0.03, 0.97, 7000],
];
// how long after a section has arrived the button comes in
const WAIT: Record<string, number> = { works: 3000, privacy: 2000, yourway: 4000 };
const APPS_AFTER = 2000; // "every app" follows "every model"
const TRAVEL = 850;

const top = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
const pageEnd = () => document.documentElement.scrollHeight - window.innerHeight;
// pricing is the last stop; only the small print is under it
const lastStop = () => { const all = scenes(); return all.length ? all[all.length - 1].to : pageEnd(); };
const barHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar")) || 0;

// A layer sticks under the bar, so where it belongs is worked out from what comes before it
function layerTop(el: HTMLElement) {
  let y = top(el.parentElement!);
  for (let s = el.parentElement!.firstElementChild; s && s !== el; s = s.nextElementSibling) y += (s as HTMLElement).offsetHeight;
  return y - barHeight();
}

function scenes(): Scene[] {
  const vh = window.innerHeight;
  const out: Scene[] = [];
  const end = pageEnd();
  const add = (el: HTMLElement, from: number, to = from, ms = 0) =>
    out.push({ el, from: Math.round(Math.min(end, Math.max(0, from))), to: Math.round(Math.min(end, Math.max(0, to))), ms });
  document.querySelectorAll<HTMLElement>("#main > section, #main > .layers > section").forEach((el) => {
    const play = PLAY.find(([name]) => el.classList.contains(name));
    const room = el.offsetHeight - vh;
    if (el.classList.contains("scene-hero")) add(el, 0);
    else if (play && room > 40) add(el, top(el) + room * play[1], top(el) + room * play[2], play[3]);
    else if (el.parentElement?.classList.contains("layers")) {
      const y = layerTop(el);
      add(el, y);
      // on a phone a section can be taller than the screen: stop part way down it too, so nothing is skipped
      const seen = vh - barHeight();
      for (let more = seen * 0.8; more < el.offsetHeight - seen * 0.35; more += seen * 0.8) add(el, y + more);
    } else add(el, top(el) - (room > 40 ? 0 : barHeight()));
  });
  return out;
}

const smooth = (n: number) => (n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2);
const steady = (n: number) => -(Math.cos(Math.PI * n) - 1) / 2;

export function Tour() {
  const [next, setNext] = useState(false);
  const [arrows, setArrows] = useState(false);
  const [edge, setEdge] = useState<"top" | "bottom" | null>("top");
  const [move] = useState(() => {
    // the move under way: `id` changes when a new one starts or someone takes over
    const m = { id: 0, busy: false, to: 0 };
    const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glide = (to: number, ms: number, shape: (n: number) => number) =>
      new Promise<boolean>((done) => {
        const id = m.id;
        const from = window.scrollY;
        const start = performance.now();
        const frame = (now: number) => {
          if (id !== m.id) { done(false); return; }
          const p = calm() || ms <= 0 ? 1 : Math.min(1, Math.max(0, (now - start) / ms));
          window.scrollTo({ top: from + (to - from) * shape(p), behavior: "instant" });
          if (p < 1) requestAnimationFrame(frame);
          else done(true);
        };
        requestAnimationFrame(frame);
      });
    const stop = () => { m.id++; m.busy = false; };
    const to = async (y: number, then?: Scene) => {
      stop();
      m.busy = true;
      m.to = then ? then.to : y;
      const id = m.id;
      if (Math.abs(y - window.scrollY) > 4 && !(await glide(y, TRAVEL, smooth))) return;
      if (then && then.to > y) {
        // what is left of the section, at its own pace
        const left = (then.to - y) / Math.max(1, then.to - then.from);
        if (!(await glide(then.to, then.ms * Math.min(1, left), steady))) return;
        // shown by the tour, the time scale ends with every line lit
        if (then.el.classList.contains("tiers")) then.el.dataset.all = "1";
      }
      if (id === m.id) m.busy = false;
    };
    const step = (dir: 1 | -1) => {
      const list = scenes();
      const y = window.scrollY;
      // pressed again while still moving: on from where it was going
      const at = m.busy && dir > 0 ? Math.max(y, m.to) : y;
      if (dir < 0) {
        const back = [...list].reverse().find((s) => s.to < at - 8 && s.from < at - 8);
        void to(back ? back.to : 0);
        return;
      }
      // someone who stopped the examples to look for themselves has seen them: Next moves on, not back to spinning
      const on = list.find((s) => s.to > at + 8 && !(!m.busy && s.el.classList.contains("wheel-sec") && y > s.from + 40));
      if (on) void to(Math.max(on.from, Math.min(y, on.to)), on);
    };
    // let go of the wheel: slow down to where it is heading
    const settle = (y: number) => { stop(); return glide(y, 700, (n) => 1 - Math.pow(1 - n, 3)); };
    return { m, to, step, stop, settle };
  });

  useEffect(() => {
    let lastScroll = performance.now();
    const arrived = new Map<Element, number>();
    const layers = Array.from(document.querySelectorAll<HTMLElement>(".layers > section"));
    const apps = document.getElementById("works");

    const look = () => {
      const now = performance.now();
      const y = window.scrollY;
      const vh = window.innerHeight;
      const bar = barHeight();
      setArrows(y > vh * 0.5);
      setEdge(y < 4 ? "top" : y > lastStop() - 4 ? "bottom" : null);

      // the layers come in as they arrive
      layers.forEach((el) => {
        // Pricing waits until it is in place, so its fade is seen; on a phone it scrolls by, so it starts sooner
        const from = el.id === "pricing" ? (window.innerWidth <= 760 ? 0.5 : 0.12) : 0.4;
        if (!arrived.has(el) && el.getBoundingClientRect().top <= bar + vh * from) {
          arrived.set(el, now);
          el.dataset.in = "1";
        }
      });
      const worksAt = apps && arrived.get(apps);
      if (apps && worksAt && !apps.dataset.apps && (now - worksAt > APPS_AFTER || y > layerTop(apps) + vh * 0.2)) apps.dataset.apps = "1";

      // is there anything left to wait for?
      const list = scenes();
      const here = [...list].reverse().find((s) => y >= s.from - 8) || list[0];
      const idle = now - lastScroll;
      let ready: boolean;
      if (!here || here === list[list.length - 1]) ready = false;
      else if (here.el.id === "how") {
        const film = here.el.querySelector<HTMLElement>(".mac-demo");
        ready = idle > 400 && (!film || film.dataset.done === "1" || film.dataset.playing !== "1");
      } else if (here.ms) ready = idle > (y >= here.to - 8 ? 150 : 900) && !document.querySelector(".wheel.held");
      else ready = idle > 250 && now - (arrived.get(here.el) ?? 0) > (WAIT[here.el.id] ?? 1200);
      setNext(ready && !move.m.busy);
    };

    const onScroll = () => { lastScroll = performance.now(); look(); };
    // scrolling by hand, or pressing anything, takes over from the tour
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(e.key)) move.stop();
    };
    // a finger on the spinning examples stops them at once
    const onTouch = (e: TouchEvent) => { if ((e.target as HTMLElement).closest?.(".wheel")) move.stop(); };
    const onLink = (e: MouseEvent) => { if ((e.target as HTMLElement).closest?.("a[href]")) move.stop(); };
    look();
    const timer = window.setInterval(look, 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", move.stop, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", move.stop, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onLink);
    return () => {
      move.stop();
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", move.stop);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", move.stop);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onLink);
    };
  }, [move]);

  // the examples wheel, taken hold of with the mouse: it follows the hand, keeps some of its speed when let go,
  // and comes to rest on a task
  useEffect(() => {
    const wheel = document.querySelector<HTMLElement>(".wheel");
    const sec = wheel?.closest<HTMLElement>(".wheel-sec");
    if (!wheel || !sec) return;
    const count = wheel.querySelectorAll("li").length;
    let drag: { y: number; from: number; at: number; speed: number } | null = null;
    // scroll for one task, and how far apart two tasks are on screen (15 degrees of the drum, 18 on a phone)
    const sizes = () => {
      const room = sec.offsetHeight - window.innerHeight;
      const r = parseFloat(getComputedStyle(wheel).getPropertyValue("--r")) || 240;
      const start = top(sec) + room * 0.04;
      const one = (room * 0.92) / (count - 1);
      return { start, one, apart: r * Math.sin(((window.innerWidth <= 760 ? 18 : 15) * Math.PI) / 180), end: start + one * (count - 1) };
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || sec.offsetHeight <= window.innerHeight) return;
      e.preventDefault();
      move.stop();
      wheel.setPointerCapture(e.pointerId);
      wheel.classList.add("held");
      drag = { y: e.clientY, from: window.scrollY, at: performance.now(), speed: 0 };
    };
    const drags = (e: PointerEvent) => {
      if (!drag) return;
      const { start, one, apart, end } = sizes();
      const now = performance.now();
      const before = window.scrollY;
      const y = Math.min(end, Math.max(start, drag.from + ((drag.y - e.clientY) / apart) * one));
      window.scrollTo({ top: y, behavior: "instant" });
      drag.speed = 0.6 * drag.speed + (0.4 * (y - before)) / Math.max(8, now - drag.at);
      drag.at = now;
    };
    const up = () => {
      if (!drag) return;
      const { start, one } = sizes();
      const speed = performance.now() - drag.at < 80 ? drag.speed : 0;
      drag = null;
      wheel.classList.remove("held");
      const task = Math.min(count - 1, Math.max(0, Math.round((window.scrollY + speed * 320 - start) / one)));
      void move.settle(start + task * one);
    };
    wheel.addEventListener("pointerdown", down);
    wheel.addEventListener("pointermove", drags);
    wheel.addEventListener("pointerup", up);
    wheel.addEventListener("pointercancel", up);
    return () => {
      wheel.removeEventListener("pointerdown", down);
      wheel.removeEventListener("pointermove", drags);
      wheel.removeEventListener("pointerup", up);
      wheel.removeEventListener("pointercancel", up);
    };
  }, [move]);

  const tab = arrows ? 0 : -1;
  return (
    <>
      <button
        type="button"
        className={next ? "next-pill on" : "next-pill"}
        aria-hidden={!next}
        tabIndex={next ? 0 : -1}
        onClick={() => { if (next) { setNext(false); move.step(1); } }}
      >
        Next
        <span className="hint-chev" aria-hidden="true"><svg className="icon"><use href="#i-chevron-down" /></svg></span>
      </button>
      <nav className={arrows ? "page-arrows on" : "page-arrows"} aria-label="Move through the page" aria-hidden={!arrows}>
        <button type="button" title="Back to the top" aria-label="Back to the top" tabIndex={tab} disabled={edge === "top"} onClick={() => void move.to(0)}>
          <svg className="icon" aria-hidden="true"><use href="#i-to-top" /></svg>
        </button>
        <button type="button" title="Back one section" aria-label="Back one section" tabIndex={tab} disabled={edge === "top"} onClick={() => move.step(-1)}>
          <svg className="icon" aria-hidden="true"><use href="#i-chevron-up" /></svg>
        </button>
        <button type="button" title="Next section" aria-label="Next section" tabIndex={tab} disabled={edge === "bottom"} onClick={() => move.step(1)}>
          <svg className="icon" aria-hidden="true"><use href="#i-chevron-down" /></svg>
        </button>
        <button type="button" title="All the way down" aria-label="All the way down" tabIndex={tab} disabled={edge === "bottom"} onClick={() => void move.to(lastStop())}>
          <svg className="icon" aria-hidden="true"><use href="#i-to-bottom" /></svg>
        </button>
      </nav>
    </>
  );
}
