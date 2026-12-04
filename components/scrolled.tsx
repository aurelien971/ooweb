"use client";

import { useEffect } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2);

// Three parts of the homepage hold the screen while the page scrolls, and what they show follows the scroll:
//  - the sentence after the hero locks in the middle in grey, then its words turn white one after another;
//  - "How it works" and the examples are "staged": each box in the track takes its turn in the middle of the
//    screen and stays there for a while before the next slides in. The line above the track names the box
//    that is in the middle. While a box is in the middle its own progress (0 to 1) drives what it shows:
//    the first step types its sentence, the second turns through its questions.
// Everything is driven by where the page is, so going back up undoes it. Nothing here changes the page's
// markup: it sets opacities, attributes and a few CSS variables after the page is on screen, so the server's
// HTML is never contradicted. People who ask for less motion get the plain stacked page; phones get the same motion, laid out for a small screen.
export function Scrolled() {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    // on touch screens the page never holds: a phone's own momentum scrolling must stay smooth
    const touch = window.matchMedia("(pointer: coarse)");
    const pins = Array.from(document.querySelectorAll<HTMLElement>(".pinned"));
    let frame = 0;

    const rest = (pin: HTMLElement) => {
      pin.querySelectorAll<HTMLElement>(".w").forEach((w) => (w.style.opacity = ""));
      pin.querySelectorAll<HTMLElement>(".type-in").forEach((t) => (t.textContent = t.dataset.full || ""));
      pin.removeAttribute("data-active");
      pin.removeAttribute("data-q");
      pin.removeAttribute("data-beat");
      pin.removeAttribute("data-step");
      pin.removeAttribute("data-line");
      pin.removeAttribute("data-pick");
      pin.querySelectorAll<HTMLElement>(".app").forEach((app) => { app.style.transform = ""; app.style.opacity = ""; app.style.removeProperty("--up"); app.classList.remove("is-uploading", "is-file", "is-name", "is-mail", "is-pick", "is-press", "is-done"); });
      pin.querySelector<HTMLElement>(".ring")?.style.removeProperty("--ring-r");
      pin.querySelectorAll<HTMLElement>("[data-final]").forEach((el) => (el.textContent = el.dataset.final || ""));
      pin.querySelectorAll<HTMLElement>(".wheel-list li").forEach((li) => { li.style.transform = ""; li.style.opacity = ""; li.classList.remove("on"); });
      pin.style.removeProperty("--x");
      ["--t", "--in", "--ll", "--lw", "--zoom", "--prog", "--shrink"].forEach((v) => pin.style.removeProperty(v));
    };

    const sentence = (pin: HTMLElement, t: number) => {
      // held in the middle; the first part of the scroll holds it grey, then the words light up one after another
      const words = Array.from(pin.querySelectorAll<HTMLElement>(".w"));
      const p = clamp((t - 0.12) / 0.7);
      const n = words.length;
      words.forEach((w, k) => {
        const lit = clamp(p * (n + 2) - k);
        w.style.opacity = String(0.22 + 0.78 * lit);
      });
    };

    const staged = (pin: HTMLElement, t: number) => {
      const track = pin.querySelector<HTMLElement>(".track");
      if (!track) return;
      const boxes = Array.from(track.children) as HTMLElement[];
      const n = boxes.length;
      // With data-intro, the heading first holds the screen alone while the boxes wait off to the right (`lead`),
      // then the first box slides in (`enter`). After that each box holds for its own time (data-holds, 1 by
      // default), then slides for `slide`; the last box holds until the section lets go.
      const intros = pin.dataset.intro !== undefined;
      const lead = intros ? 0.55 : 0;
      const enter = intros ? 0.6 : 0;
      const slide = 0.45;
      const holds = boxes.map((_, k) => Number((pin.dataset.holds || "").split(",")[k]) || 1);
      const total = lead + enter + holds.reduce((a, b) => a + b, 0) + (n - 1) * slide;
      let at = t * total;

      const stage = track.parentElement as HTMLElement;
      const centre = (k: number) => boxes[k].offsetLeft + boxes[k].offsetWidth / 2 - stage.clientWidth / 2;
      let i = 0;
      let p = 0; // the box's own progress while it holds
      let x: number;
      let named: string;
      let intro = 0; // how far the first box has come in (0 to 1)
      if (intros && at < lead + enter) {
        intro = ease(clamp((at - lead) / enter));
        // off the right-hand edge to start with
        x = centre(0) - (stage.clientWidth / 2 + boxes[0].offsetWidth / 2 + 24) * (1 - intro);
        named = intro > 0.5 ? "0" : "intro";
      } else {
        intro = 1;
        at -= lead + enter;
        while (i < n - 1 && at > holds[i] + slide) { at -= holds[i] + slide; i++; }
        p = clamp(at / holds[i]);
        const move = i < n - 1 && at > holds[i] ? clamp((at - holds[i]) / slide) : 0;
        x = centre(i) + (centre(Math.min(n - 1, i + 1)) - centre(i)) * ease(move);
        // past the midpoint of a slide, the next box is the one being named
        named = String(move > 0.5 ? i + 1 : i);
      }
      pin.style.setProperty("--x", `${x.toFixed(1)}px`);
      pin.style.setProperty("--in", (1 - clamp(intro * 1.8)).toFixed(3));
      if (pin.dataset.active !== named) pin.dataset.active = named;

      // the line under the boxes runs from the first box's left edge to the last one's right edge, and is drawn
      // up to the right edge of the box in the middle of the screen
      const first = boxes[0];
      const last = boxes[n - 1];
      const length = last.offsetLeft + last.offsetWidth - first.offsetLeft;
      const reach = x + stage.clientWidth / 2 + first.offsetWidth / 2 - first.offsetLeft;
      pin.style.setProperty("--ll", `${first.offsetLeft}px`);
      pin.style.setProperty("--lw", `${length}px`);
      pin.style.setProperty("--t", clamp(reach / length).toFixed(4));

      // the first step types its sentence as it holds
      const typer = boxes[0].querySelector<HTMLElement>(".type-in");
      if (typer) {
        const full = typer.dataset.full || "";
        const shown = i === 0 ? full.slice(0, Math.round(clamp(p * 1.6) * full.length)) : full;
        if (typer.textContent !== shown) typer.textContent = shown;
      }
      // the second turns through its questions, then says it has all it needs (q = the number of questions)
      const qs = boxes[1]?.querySelectorAll(".q").length || 0;
      if (qs) {
        const q = i === 1 ? Math.min(qs, Math.floor(clamp(p * 1.1) * (qs + 1))) : i > 1 ? qs : 0;
        if (pin.dataset.q !== String(q)) pin.dataset.q = String(q);
      }
    };

    // the time scale: three figures in turn, the last one holding until the section lets go
    // the time scale, in five beats: the first line of the heading, then the second ("is time you won't get
    // back") takes over, then the three figures light up one below the other and stay lit
    const TIER_BEATS = 5;
    const tiers = (pin: HTMLElement, t: number) => {
      const beat = String(Math.min(TIER_BEATS - 1, Math.floor(t * TIER_BEATS * 1.05)));
      if (pin.dataset.beat !== beat) pin.dataset.beat = beat;
    };

    // How it works: one task played through as the page moves, as a list of moments, each with its share of the
    // scroll. The third number, where there is one, is how far into that moment the page holds if someone is
    // scrolling fast (see the holds below): once the sentence is typed, once each answer is picked, on the tick,
    // on "Start task", once the first application is in, and once all fifty are.
    //  type   the sentence is typed into the bar
    //  q1-q3  each question in turn, its answer filling in
    //  done   the green tick
    //  watch  "Now watch me do it once" and the button
    //  open   a careers page opens out of the button
    //  fill   the first application is filled in and submitted
    //  ring   the window steps back onto a ring, the next jobs showing either side
    //  count  the ring turns to the left while the count runs up to fifty
    const set = (el: HTMLElement | null, text: string) => {
      if (!el) return;
      if (el.dataset.final === undefined) el.dataset.final = el.textContent || "";
      if (el.textContent !== text) el.textContent = text;
    };
    const FLOW: [string, number, number?][] = [
      ["type", 1.1, 0.85],
      ["q1", 1.6, 0.7],
      ["q2", 1.6, 0.7],
      ["q3", 1.6, 0.7],
      ["done", 0.9, 0.5],
      ["watch", 0.8, 0.55],
      ["open", 0.5],
      ["fill", 3.4, 0.95],
      ["ring", 0.6],
      ["count", 3.4, 0.97],
    ];
    const FLOW_TOTAL = FLOW.reduce((a, f) => a + f[1], 0);
    const flowStops = () => {
      const out: number[] = [];
      let acc = 0;
      FLOW.forEach(([, len, stop]) => {
        if (stop !== undefined) out.push((acc + len * stop) / FLOW_TOTAL);
        acc += len;
      });
      return out;
    };
    const RING = 26; // degrees between two windows on the ring
    const flow = (pin: HTMLElement, t: number) => {
      let at = t * FLOW_TOTAL;
      let k = 0;
      while (k < FLOW.length - 1 && at > FLOW[k][1]) { at -= FLOW[k][1]; k++; }
      const p = clamp(at / FLOW[k][1]);

      const step = k === 0 ? 0 : k <= 4 ? 1 : k === 5 ? 2 : 3;
      if (pin.dataset.step !== String(step)) pin.dataset.step = String(step);
      const active = String(Math.min(step, 2));
      if (pin.dataset.active !== active) pin.dataset.active = active;

      // the sentence
      const typer = pin.querySelector<HTMLElement>(".type-in");
      if (typer) {
        const full = typer.dataset.full || "";
        const shown = k === 0 ? full.slice(0, Math.round(clamp(p / 0.6) * full.length)) : full;
        if (typer.textContent !== shown) typer.textContent = shown;
      }
      // the questions: which one is showing (3 = the tick), and whether its answer has been picked yet
      const q = k === 0 ? 0 : k <= 3 ? k - 1 : 3;
      if (pin.dataset.q !== String(q)) pin.dataset.q = String(q);
      const pick = k >= 1 && k <= 3 ? (p > 0.3 ? "1" : "0") : "1";
      if (pin.dataset.pick !== pick) pin.dataset.pick = pick;

      // the window opening, the first application, the ring
      const zoom = k === 6 ? ease(clamp(p / 0.85)) : k > 6 ? 1 : 0;
      const f = k === 7 ? p : k > 7 ? 1 : 0;
      const shrink = k === 8 ? ease(p) : k > 8 ? 1 : 0;
      const c = k === 9 ? clamp(p / 0.9) : 0;
      pin.style.setProperty("--zoom", zoom.toFixed(3));
      pin.style.setProperty("--shrink", shrink.toFixed(3));

      const first = pin.querySelector<HTMLElement>(".app.first");
      if (first) {
        // the résumé uploads (a bar runs along the box), then each field is typed out letter by letter and gets
        // its tick, "Yes" is picked, the button is pressed, and the application is submitted
        const up = clamp((f - 0.05) / 0.15);
        first.style.setProperty("--up", up.toFixed(3));
        first.classList.toggle("is-uploading", f > 0.05 && up < 1);
        first.classList.toggle("is-file", up >= 1);
        first.classList.toggle("is-name", f > 0.43);
        first.classList.toggle("is-mail", f > 0.65);
        first.classList.toggle("is-pick", f > 0.71);
        first.classList.toggle("is-press", f > 0.78 && f <= 0.84);
        first.classList.toggle("is-done", f > 0.84);
        set(first.querySelector(".f-pc"), `${Math.round(up * 100)}%`);
        const [name, mail] = Array.from(first.querySelectorAll<HTMLElement>(".f-type"));
        const typed = (el: HTMLElement | undefined, from: number, to: number) => {
          if (!el) return;
          const full = el.dataset.full || "";
          set(el, full.slice(0, Math.round(clamp((f - from) / (to - from)) * full.length)));
        };
        typed(name, 0.26, 0.42);
        typed(mail, 0.46, 0.64);
      }

      const ring = pin.querySelector<HTMLElement>(".ring");
      const apps = Array.from(pin.querySelectorAll<HTMLElement>(".app"));
      if (ring && apps.length) {
        // the ring's radius is set so neighbouring windows sit just apart
        const r = (apps[0].offsetWidth * 1.08) / (2 * Math.sin((RING / 2) * (Math.PI / 180)));
        ring.style.setProperty("--ring-r", `${r.toFixed(0)}px`);
        // each window rests facing you for a moment, then swipes off to the left as the next comes in
        const raw = c * (apps.length - 1);
        const base = Math.floor(raw);
        const pos = Math.min(apps.length - 1, base + ease(clamp((raw - base - 0.3) / 0.7)));
        apps.forEach((app, i) => {
          const angle = (i - pos) * RING;
          const far = Math.abs(angle);
          if (far > 80) {
            if (app.style.opacity !== "0") app.style.opacity = "0";
            return;
          }
          // the ones already done drift up a little and fade away as they go off to the left
          const lift = angle < 0 ? angle * 1.4 : 0;
          app.style.transform = `rotateY(${angle.toFixed(2)}deg) translateZ(var(--ring-r)) translateY(${lift.toFixed(1)}px)`;
          const facing = Math.abs(i - pos) < 0.5;
          const fade = Math.pow(Math.cos((far * Math.PI) / 180), 1.6) * (angle < 0 ? clamp(1 + angle / 48) : 1);
          app.style.opacity = (fade * (facing ? 1 : shrink * 0.7)).toFixed(3);
        });
      }

      // the count under the ring: the first application is in once it has been submitted
      const done = c > 0 ? 1 + Math.round(c * 49) : f > 0.84 ? 1 : 0;
      pin.style.setProperty("--prog", (done / 50).toFixed(3));
      set(pin.querySelector(".n-done"), String(done));
      set(pin.querySelector(".n-min"), String(Math.round((34 * done) / 50)));
      set(pin.querySelector(".n-cost"), `$${((1.12 * done) / 50).toFixed(2)}`);
    };

    // The examples wheel: the tasks sit round a drum that turns upwards as the page moves. The one facing you
    // is lit; the others tilt away, shrink and fade the further round they are.
    const wheel = (pin: HTMLElement, t: number) => {
      // degrees between two tasks on the drum: the phone's drum is smaller, so its tasks sit further apart
      const STEP = window.innerWidth <= 760 ? 18 : 15;
      const items = Array.from(pin.querySelectorAll<HTMLElement>(".wheel-list li"));
      const n = items.length;
      const pos = clamp((t - 0.04) / 0.92) * (n - 1);
      items.forEach((li, i) => {
        const angle = (i - pos) * STEP;
        const far = Math.abs(angle);
        if (far > 90) {
          if (li.style.opacity !== "0") li.style.opacity = "0";
          return;
        }
        li.style.transform = `rotateX(${(-angle).toFixed(2)}deg) translateZ(var(--r))`;
        li.style.opacity = (Math.pow(Math.cos((far * Math.PI) / 180), 2.2) * (far < STEP / 2 ? 1 : 0.55)).toFixed(3);
        li.classList.toggle("on", far < STEP / 2);
      });
    };

    // Holds. At the end of each key moment the page stops for a quarter of a second on the way down, so a quick flick still lands on
    // every step: the three figures of the time scale, each step of How it works, and the end of the examples.
    // Pricing, once it has covered Privacy, holds for half a second at any speed. It only catches scrolling done by
    // hand (wheel, trackpad, keys, touch), never a jump from a link, and while it holds it swallows the rest of
    // the gesture, up to a limit, so the next flick starts fresh.
    const TIER_STOPS = [0.1, 0.29, 0.48, 0.67, 0.86]; // just into each of the five beats
    const HOLD = 250; // how long a hold lasts: enough to land on the step, short enough to power through
    const GRACE = 200; // a gesture still going this long after the hold ends is let through
    const QUIET = 140; // the gesture has finished once nothing has come in for this long
    const FAST = 0.4; // pixels a millisecond: slower than this, the page is being read line by line, so it is not held
    const PRICING_HOLD = 500;
    type Stop = { y: number; always: boolean; ms: number };
    let stops: Stop[] = [];
    const measure = () => {
      stops = [];
      if (calm.matches || touch.matches) return;
      const vh = window.innerHeight;
      pins.forEach((pin) => {
        const room = pin.offsetHeight - vh;
        if (room <= 0) return;
        const top = pin.getBoundingClientRect().top + window.scrollY;
        const ts = pin.classList.contains("tiers") ? TIER_STOPS
          : pin.classList.contains("flow") ? flowStops()
          : pin.classList.contains("wheel-sec") ? [0.97]
          : [];
        ts.forEach((t) => stops.push({ y: Math.round(top + room * t), always: false, ms: HOLD }));
      });
      // a section that sticks under the bar holds once it has arrived there
      const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar")) || 0;
      document.querySelectorAll<HTMLElement>("[data-hold]").forEach((el) => {
        const parent = el.parentElement;
        if (!parent) return;
        let y = parent.getBoundingClientRect().top + window.scrollY;
        for (let s = parent.firstElementChild; s && s !== el; s = s.nextElementSibling) y += (s as HTMLElement).offsetHeight;
        stops.push({ y: Math.round(y - bar), always: true, ms: PRICING_HOLD });
      });
    };

    let lastY = window.scrollY;
    let held = -1;
    let heldAt = 0;
    let heldFor = HOLD;
    let input = -1e9;
    const holding = () => {
      if (held < 0) return false;
      const now = performance.now();
      if (now - heldAt < heldFor || (now - heldAt < heldFor + GRACE && now - input < QUIET)) return true;
      held = -1;
      return false;
    };
    let recent: [number, number][] = []; // where the page was over the last moment, to tell a flick from reading
    const onScroll = () => {
      const y = window.scrollY;
      const now = performance.now();
      if (holding()) {
        if (Math.abs(y - held) > 1) window.scrollTo({ top: held, behavior: "instant" });
        recent = [];
        return;
      }
      // only a fast scroll is held: someone reading their way down never feels it. The speed is taken over the
      // last 150ms, because the browser animates each notch of a mouse wheel in a quick burst of its own.
      recent.push([now, y]);
      while (recent.length > 1 && now - recent[0][0] > 150) recent.shift();
      const speed = Math.abs(y - recent[0][1]) / Math.max(60, now - recent[0][0]);
      if (now - input < 600) {
        let hit: Stop | null = null;
        stops.forEach((s) => {
          if (!s.always && speed <= FAST) return;
          // only on the way down: going back up is never held
          const crossed = lastY < s.y && y >= s.y;
          if (crossed && (!hit || Math.abs(s.y - lastY) < Math.abs(hit.y - lastY))) hit = s;
        });
        if (hit) {
          const { y: at, ms } = hit as Stop;
          held = at;
          heldAt = performance.now();
          heldFor = ms;
          lastY = at;
          window.scrollTo({ top: at, behavior: "instant" });
          return;
        }
      }
      lastY = y;
    };
    const KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"]);
    const onInput = (e: Event) => {
      if (e instanceof KeyboardEvent && (!KEYS.has(e.key) || (e.target as HTMLElement).closest?.("input, textarea, select, button, [contenteditable]"))) return;
      input = performance.now();
      if (holding()) e.preventDefault();
    };

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      pins.forEach((pin) => {
        if (calm.matches) { rest(pin); return; }
        const rect = pin.getBoundingClientRect();
        const room = rect.height - vh;
        const t = room > 0 ? clamp(-rect.top / room) : 1;
        if (pin.querySelector(".sentence")) sentence(pin, t);
        else if (pin.classList.contains("staged")) staged(pin, t);
        else if (pin.classList.contains("tiers")) tiers(pin, t);
        else if (pin.classList.contains("flow")) flow(pin, t);
        else if (pin.classList.contains("wheel-sec")) wheel(pin, t);
      });
    };

    const ask = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const remeasure = () => { measure(); ask(); };
    draw();
    measure();
    const sizes = new ResizeObserver(remeasure);
    sizes.observe(document.body);
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onInput, { passive: false });
    window.addEventListener("touchmove", onInput, { passive: false });
    window.addEventListener("keydown", onInput);
    window.addEventListener("resize", remeasure);
    calm.addEventListener("change", remeasure);
    touch.addEventListener("change", remeasure);
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", ask);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onInput);
      window.removeEventListener("touchmove", onInput);
      window.removeEventListener("keydown", onInput);
      window.removeEventListener("resize", remeasure);
      calm.removeEventListener("change", remeasure);
      touch.removeEventListener("change", remeasure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

// A sentence whose words can light up one by one. Each word is its own span; the spaces stay plain text.
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 ? " " : ""}
          <span className="w">{word}</span>
        </span>
      ))}
    </>
  );
}
