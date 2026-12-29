"use client";

import { useRef, useState } from "react";

// A sentence to say to Daytone, ready to copy
export function Say({ children }: { children: string }) {
  const [done, setDone] = useState(false);
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copy = async () => {
    try { await navigator.clipboard.writeText(children); } catch { return; }
    setDone(true);
    clearTimeout(later.current);
    later.current = setTimeout(() => setDone(false), 1600);
  };
  return (
    <div className="say">
      <p>“{children}”</p>
      <button type="button" className="small" onClick={copy}><span aria-live="polite">{done ? "Copied" : "Copy"}</span></button>
    </div>
  );
}
