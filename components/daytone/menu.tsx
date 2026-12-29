"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ThinIcon, type Thin } from "./thin";
import "./menu.css";

// The menu in the bar: every page with a line that says what is there, and the newest post beside them. The links are in
// the page from the start, open or not, so search engines follow them. On a phone the same button holds everything.
const LINKS: [href: string, name: string, line: string][] = [
  ["/what-is-daytone", "What is Daytone?", "How it works, and what it can’t do"],
  ["/use-cases", "Use cases", "Boring jobs you can hand over"],
  ["/compare", "Compare", "Which tool fits your job"],
  ["/questions", "Questions", "Short, straight answers"],
  ["/blog", "Blog", "Ways to get your time back"],
  ["/careers", "Careers", "The founding team, and the pay"],
  ["/contact", "Get in touch", "Ask us anything"],
];

// The picture beside them: a few boring tasks, one of them already done
const TASKS: [icon: Thin, name: string, hue: number][] = [["mail", "Sum up my inbox", 9], ["receipt", "List my receipts", 4], ["basket", "Do the food shop", 2]];

export type Latest = { slug: string; title: string; day: string };

export function Menu({ latest }: { latest: Latest }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", key); };
  }, [open]);

  // A mouse opens it by resting on it. It waits a moment before closing, so the way down to the panel is forgiving.
  const over = (e: React.PointerEvent) => { if (e.pointerType === "mouse") { clearTimeout(later.current); setOpen(true); } };
  const out = (e: React.PointerEvent) => { if (e.pointerType === "mouse") { clearTimeout(later.current); later.current = setTimeout(() => setOpen(false), 220); } };
  const shut = () => setOpen(false);

  return (
    <div ref={box} className="menu" data-open={open} onPointerEnter={over} onPointerLeave={out}
      onBlur={(e) => { if (e.relatedTarget && !box.current?.contains(e.relatedTarget)) setOpen(false); }}>
      {/* a mouse has it open already by the time it presses, so its press never closes it; touch and keys open and close */}
      <button ref={button} type="button" aria-expanded={open} aria-controls="menu"
        onClick={(e) => { const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse"; setOpen((was) => mouse || !was); }}>
        <span className="wide-word">Explore</span><span className="thin-word">Menu</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6.500 4 4 4-4" /></svg>
      </button>
      <div id="menu" className="menu-panel">
        <ul>
          <li className="menu-price"><Link href="/pricing" onClick={shut}><strong>Pricing</strong><span>Two plans, and what a credit is</span></Link></li>
          {LINKS.map(([href, name, line]) => <li key={href}><Link href={href} onClick={shut}><strong>{name}</strong><span>{line}</span></Link></li>)}
        </ul>
        <Link className="menu-post" href={`/blog/${latest.slug}`} onClick={shut}>
          <span className="menu-art" aria-hidden="true">
            {TASKS.map(([icon, name, hue]) => <span key={name} style={{ "--hue": `var(--day-${hue})` } as React.CSSProperties}><ThinIcon name={icon} />{name}<i /></span>)}
          </span>
          <strong>{latest.title}</strong>
          <span>Blog · {latest.day}</span>
        </Link>
      </div>
    </div>
  );
}
