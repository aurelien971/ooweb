import type { Metadata } from "next";
import { Read } from "@/components/daytone/read";
import "@/components/daytone/plain.css";

export const metadata: Metadata = {
  title: "What’s new in Daytone",
  description: "Every version of Daytone for Mac, what changed in it and when it came out.",
};

// One entry a release, newest first, from the app's own history. Add one each time a version goes out.
const RELEASES: { version: string; date: string; day: string; what: string[] }[] = [
  {
    version: "0.2.3", date: "2026-12-29", day: "29 December 2026",
    what: [
      "If you pay with credits, the app now shows credits everywhere, not dollars.",
      "A run that gets something done uses at least 5 credits.",
      "The plans are called Simple and Pro.",
      "Working in your other Mac apps now works on macOS 13 too.",
    ],
  },
  {
    version: "0.2.2", date: "2026-12-29", day: "29 December 2026",
    what: ["Talk instead of typing, on any Mac."],
  },
  {
    version: "0.2.1", date: "2026-12-29", day: "29 December 2026",
    what: ["A softer glow around the clock on Home."],
  },
  {
    version: "0.2.0", date: "2026-12-29", day: "29 December 2026",
    what: [
      "A new name and look. Daytone used to be called onlyonce.",
      "Tasks can read photos, receipts, scans and Word files.",
      "Tasks can watch a video or listen to a recording.",
      "What a task has done the same way twice, it can do by itself. Never a send, a payment or a sign-in.",
      "What was sent once isn’t sent again.",
      "Recording is easier to see, and Settings is sorted by subject.",
    ],
  },
  {
    version: "0.1.1", date: "2026-12-11", day: "11 December 2026",
    what: [
      "Show a task in any Mac app, not only in Daytone’s own browser.",
      "Change a task by pressing the words in its sentence, like the time or the place.",
      "Links and email addresses can be pressed wherever they show up.",
    ],
  },
  { version: "0.1.0", date: "2026-12-08", day: "8 December 2026", what: ["The first version."] },
];

export default function Changelog() {
  return (
    <Read title="What’s new" lead="Every version, newest first.">
      <div className="plain">
        {RELEASES.map((r) => (
          <section key={r.version} style={{ display: "contents" }}>
            <h2 id={r.version}>{r.version}<time className="small quiet" dateTime={r.date}>{r.day}</time></h2>
            <ul>{r.what.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        ))}
      </div>
    </Read>
  );
}
