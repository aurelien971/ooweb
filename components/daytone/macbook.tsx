"use client";

import { memo, useEffect, useRef, useState } from "react";
import "./mac.css";

// A MacBook Pro to show things on: bezel, notch, menu bar, desktop and Dock. The screen is laid out at a size
// real Macs use (1280 by 832 points) and scaled to fit, so it always looks the same. Where it is squeezed it becomes a plain
// upright screen instead, with the same thin edge all round: no notch and no keyboard half, which look wrong that narrow.
export const SIZE = { wide: { w: 1280, h: 832 }, tall: { w: 430, h: 560 } };
export type Fit = { s: number; tall: boolean };

// As large as the space allows
export function useFit() {
  const room = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<Fit>({ s: 0.7, tall: false });
  useEffect(() => {
    const box = room.current;
    if (!box) return;
    const size = () => {
      const tall = box.clientWidth < 620;
      const { w, h } = tall ? SIZE.tall : SIZE.wide;
      // 24 for the bezel, 16 for the base, which sticks out on both sides; the upright one has no base
      const s = Math.min(1.3, box.clientWidth / ((w + 24) * (tall ? 1 : 1.09)), box.clientHeight / (h + 24 + (tall ? 0 : 16)));
      setFit({ s: Math.max(0.3, s), tall });
    };
    const watch = new ResizeObserver(size);
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  return [room, fit] as const;
}

export const Lights = () => <span className="lights"><i></i><i></i><i></i></span>;

const MenuBar = memo(function MenuBar({ app, clock }: { app: string; clock: string }) {
  return (
    <div className="m-bar">
      <svg className="m-apple" viewBox="0 0 24 24"><use href="#i-apple" /></svg>
      <b>{app}</b>
      <span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span>
      <span className="m-right">
        <svg className="m-batt" viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity="0.5" /><rect x="2" y="2" width="15" height="8" rx="1.8" fill="currentColor" /><path d="M23 4v4c.9-.3 1.5-1.1 1.5-2S23.900 4.300 23 4z" fill="currentColor" opacity="0.5" /></svg>
        <svg className="m-wifi" viewBox="0 0 18 13"><path d="M9 12.200 6.700 9.800a3.200 3.200 0 0 1 4.600 0zM4.600 7.700a6.200 6.200 0 0 1 8.800 0M2 5a9.900 9.900 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span>{clock}</span>
      </span>
    </div>
  );
});

const DOCK: [string, string][] = [
  ["finder", "Finder"], ["safari", "Safari"], ["mail", "Mail"], ["messages", "Messages"], ["photos", "Photos"],
  ["maps", "Maps"], ["notes", "Notes"], ["reminders", "Reminders"], ["numbers", "Numbers"], ["pages", "Pages"], ["music", "Music"],
];
const Dock = memo(function Dock({ browser, tall }: { browser: boolean; tall: boolean }) {
  return (
    <div className="m-dock">
      {(tall ? DOCK.slice(0, 6) : DOCK).map(([file, name]) => (
        <span key={file} className={file === "finder" || (file === "safari" && browser) ? "open" : undefined}>
          <img src={`/assets/apps/${file}.png`} alt="" title={name} />
        </span>
      ))}
      <i></i>
      <span className="open own"><img src="/daytone/icon-256.png" alt="" /></span>
    </div>
  );
});

export function MacBook({ room, fit, screen, app, clock = "Tue 9:41", browser = false, children }: {
  room: React.RefObject<HTMLDivElement | null>;
  fit: Fit;
  screen?: React.RefObject<HTMLDivElement | null>;
  app: string;
  clock?: string;
  browser?: boolean;
  children: React.ReactNode;
}) {
  const { w, h } = fit.tall ? SIZE.tall : SIZE.wide;
  return (
    <div className="mac-room" ref={room}>
      <div className="mac-size" style={{ width: (w + 24) * fit.s, height: (h + (fit.tall ? 24 : 40)) * fit.s }}>
        <div className={fit.tall ? "mac tall" : "mac"} style={{ width: w + 24, transform: `scale(${fit.s})` }}>
          <div className="mac-lid">
            <div className="mac-screen" ref={screen} style={{ width: w, height: h }}>
              <div className="m-wall"></div>
              <MenuBar app={app} clock={clock} />
              {children}
              <Dock browser={browser} tall={fit.tall} />
            </div>
          </div>
          {!fit.tall && <div className="mac-base"><i></i></div>}
        </div>
      </div>
    </div>
  );
}
