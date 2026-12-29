import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { COMPARES, PICK, READ } from "@/lib/compare";

export const metadata: Metadata = {
  title: "Mac automation tools compared: which one fits your job?",
  description: "A short guide to picking a Mac automation tool: Apple Shortcuts, Keyboard Maestro, Zapier, n8n, ChatGPT or Daytone, and when each one is the better pick.",
};

export default function CompareAll() {
  return (
    <Read wide title="Which tool fits your job?" lead="Daytone isn’t the best pick for everything. Start with the job, then choose.">
      <div className="result glass" style={{ marginTop: 48 }}>
        <table>
          <thead><tr><th scope="col">Your job</th><th scope="col">Try</th><th scope="col">Because</th></tr></thead>
          <tbody>{PICK.map(([job, tool, why]) => <tr key={job}><td>{job}</td><td>{tool}</td><td>{why}</td></tr>)}</tbody>
        </table>
      </div>
      <h2>Three things to check first</h2>
      <ul>
        <li><strong>Is it the same every time?</strong> If so, a tool with fixed steps is faster and cheaper.</li>
        <li><strong>Does it have to run while your Mac is off?</strong> If so, pick one that runs in the cloud.</li>
        <li><strong>What happens if it gets it wrong?</strong> Pick one that shows you the work before anything is sent.</li>
      </ul>
      <div className="others">
        <h2>Daytone next to each one</h2>
        <div className="cards">
          {COMPARES.map((c) => (
            <Link key={c.slug} href={`/compare/${c.slug}`} style={{ "--hue": `var(--day-${c.hue})` } as React.CSSProperties}><h3>{c.name}</h3><p className="quiet">{c.line}</p></Link>
          ))}
        </div>
      </div>
      <p className="small quiet" style={{ marginTop: 24 }}>We make Daytone, so read this with that in mind. Facts about the others come from their own sites, read on {READ}.</p>
    </Read>
  );
}
