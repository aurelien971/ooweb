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
    <Read title="Which tool fits your job?" lead="Daytone isn’t the best pick for everything.">
      <ul className="rows">
        {PICK.map(([job, tool, why]) => (
          <li key={job}><div className="row"><div><h2>{job}</h2><p className="small quiet">{why}</p></div><div className="fact">{tool}</div></div></li>
        ))}
      </ul>
      <div className="next">
        <h2>Daytone next to each one</h2>
        <ul className="rows">
          {COMPARES.map((c) => (
            <li key={c.slug}><Link href={`/compare/${c.slug}`}><div>{c.name}</div><div className="fact small quiet">{c.line}</div></Link></li>
          ))}
        </ul>
      </div>
      <p className="aside small quiet">We make Daytone, so read this with that in mind. Facts about the others come from their own sites, read on {READ}.</p>
    </Read>
  );
}
