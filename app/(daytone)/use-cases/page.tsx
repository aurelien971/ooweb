import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { ThinIcon, type Thin } from "@/components/daytone/thin";
import { CASES } from "@/lib/cases";

export const metadata: Metadata = {
  title: "What you can automate on a Mac with Daytone",
  description: "Six jobs that cross your apps: the weekly meeting, follow-ups, what today needs, receipts, a group trip and job applications. Watch each one, start to finish.",
};

// Every part of a task is a sentence you can change. All of these work in the app today.
const PARTS: [icon: Thin, name: string, say: string][] = [
  ["eye", "Where it looks", "Read my email, my notes and the school’s website."],
  ["spark", "How it thinks", "Tell me who sounds unhappy, even if they don’t say it."],
  ["table", "What you get", "Make a table, laid out like last month’s."],
  ["key", "Codes", "If the site emails a code, find it and type it in."],
  ["clock", "When", "Do it every weekday at 7."],
  ["yes", "What it asks first", "Show me before anything is sent."],
];

export default function UseCases() {
  return (
    <Read wide title="What can you hand over?" lead="The jobs that have you going from app to app. Pick one and watch it.">
      <div className="tiles">
        {CASES.map((c) => (
          <Link key={c.slug} href={`/use-cases/${c.slug}`} style={{ "--hue": `var(--day-${c.hue})` } as React.CSSProperties}>
            <ThinIcon name={c.icon} />
            <h2>{c.name}</h2>
            <p className="small quiet">{c.line}</p>
          </Link>
        ))}
      </div>
      <div className="any glass">
        <h2>Anything else</h2>
        <p className="quiet">Say it in your own words. You can change every part.</p>
        <ul>
          {PARTS.map(([icon, name, say]) => (
            <li key={name}>
              <ThinIcon name={icon} />
              <h3>{name}</h3>
              <p className="small quiet">“{say}”</p>
            </li>
          ))}
        </ul>
        <Link className="small" href="/guides/what-to-say">More sentences to copy</Link>
      </div>
    </Read>
  );
}
