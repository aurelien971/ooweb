"use client";

import { useEffect, useState } from "react";

// The tabs down the left: one for each section, with a thumb that slides to the one on screen while the others dim.
export function Rail({ stops }: { stops: [id: string, name: string][] }) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    // the section under the middle of the window is the one being read; past the last one, the last stays
    const look = () => {
      const at = stops.findLastIndex(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight / 2);
      setNow(Math.max(0, at));
    };
    look();
    window.addEventListener("scroll", look, { passive: true });
    window.addEventListener("resize", look);
    return () => {
      window.removeEventListener("scroll", look);
      window.removeEventListener("resize", look);
    };
  }, [stops]);

  return (
    <nav className="rail" aria-label="On this page" style={{ "--now": now } as React.CSSProperties}>
      <i aria-hidden="true" />
      {stops.map(([id, name], i) => <a key={id} href={`#${id}`} aria-current={i === now ? "true" : undefined}>{name}</a>)}
    </nav>
  );
}
