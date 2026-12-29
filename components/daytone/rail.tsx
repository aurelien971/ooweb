"use client";

import { useEffect, useState } from "react";

// The tabs down the left: one for each section, with a thumb that slides to the one on screen while the others dim.
export function Rail({ stops }: { stops: [id: string, name: string][] }) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    // the section under the middle of the window is the one being read
    const watch = new IntersectionObserver((entries) => {
      const here = entries.filter((e) => e.isIntersecting).at(-1); // the newest: a quick jump can bring several at once
      if (here) setNow(stops.findIndex(([id]) => id === here.target.id));
    }, { rootMargin: "-50% 0px -50% 0px" });
    stops.forEach(([id]) => { const el = document.getElementById(id); if (el) watch.observe(el); });
    return () => watch.disconnect();
  }, [stops]);

  return (
    <nav className="rail" aria-label="On this page" style={{ "--now": now } as React.CSSProperties}>
      <i aria-hidden="true" />
      {stops.map(([id, name], i) => <a key={id} href={`#${id}`} aria-current={i === now ? "true" : undefined}>{name}</a>)}
    </nav>
  );
}
