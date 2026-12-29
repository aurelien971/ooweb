"use client";

import { useEffect, useState } from "react";

// The tabs down the left: one for each section, with a thumb that slides to the one on screen while the others dim.
// `reading` is for an article: its parts are short, so the one near the top of the window counts, not the one in the middle.
export function Rail({ stops, reading }: { stops: [id: string, name: string][]; reading?: boolean }) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    // the section under the line is the one being read; past the last one, the last stays
    const look = () => {
      const line = reading ? 200 : window.innerHeight / 2;
      const at = stops.findLastIndex(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      const end = reading && window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setNow(end ? stops.length - 1 : Math.max(0, at));
    };
    look();
    window.addEventListener("scroll", look, { passive: true });
    window.addEventListener("resize", look);
    return () => {
      window.removeEventListener("scroll", look);
      window.removeEventListener("resize", look);
    };
  }, [stops, reading]);

  return (
    <nav className="rail" aria-label="On this page" style={{ "--now": now } as React.CSSProperties}>
      <i aria-hidden="true" />
      {stops.map(([id, name], i) => <a key={id} href={`#${id}`} aria-current={i === now ? "true" : undefined}>{name}</a>)}
    </nav>
  );
}
