"use client";

import { useEffect, useRef } from "react";

// "See your results the way you like": one onlyonce window turning the same morning emails into a to-do list, a
// pie chart, a week's calendar and one line, each from a plain request. It plays while it is on screen and pauses
// when it is not; with reduced motion it stays on its still picture until pressed.
export function YourWay() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { v.controls = true; return; }
    // coming back to it starts it again from the first email
    let left = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.6) {
        if (left) { v.currentTime = 0; left = false; }
        v.play().catch(() => {});
      } else if (!e.isIntersecting) { v.pause(); left = true; }
    }, { threshold: [0, 0.6] });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section id="yourway" className="yourway" data-hold aria-labelledby="yourway-title">
      <div className="wrap">
        <h2 id="yourway-title" className="display two"><span>See your results</span><span>the way you like.</span></h2>
        <p className="yourway-sub">Say how you’d like it laid out. It stays that way next time.</p>
        <div className="yourway-film">
          <video
            ref={ref}
            src="/assets/film/onlyonce-your-way.mp4"
            poster="/assets/film/onlyonce-your-way.jpg"
            width={1920}
            height={1080}
            muted
            loop
            playsInline
            preload="metadata"
            aria-describedby="yourway-words"
          />
        </div>
        <p id="yourway-words" className="sr-only">
          A list of morning emails. Asked “Just tell me what needs doing”, it becomes three things to do. Asked for a pie
          chart of who they are from, it draws one. Asked to put them on this week’s calendar, it does. Asked for one line,
          it says the three things that need you.
        </p>
      </div>
    </section>
  );
}
