import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { HIRING, ROLES, WHERE } from "@/lib/roles";

export const metadata: Metadata = {
  title: "Careers: the founding team · Daytone",
  description: `${HIRING ? "Open roles" : "The roles we plan to hire"} for Daytone’s founding team, in ${WHERE}, with the pay and the share of the company for each one.`,
};

export default function Careers() {
  return (
    <Read wide title="Give people their evenings back" lead={HIRING
      ? `We’re hiring the founding team in ${WHERE}. The pay is on every role, and so is your share of the company.`
      : "This is the founding team we plan to hire. The roles aren’t open yet. Put your name down and you’ll hear first."} end={false}>
      {["Building", "Growing", "Running"].map((team) => (
        <div key={team} className="roles">
          <h2>{team}</h2>
          <ul>
            {ROLES.filter((r) => r.team === team).map((r) => (
              <li key={r.slug}>
                <Link href={`/careers/${r.slug}`} className="glass" style={{ "--hue": `var(--day-${r.hue})` } as React.CSSProperties}>
                  <span><strong>{r.name}</strong><span className="quiet">{r.line}</span></span>
                  <span className="role-pay"><strong>{r.pay}</strong><span className="quiet">and {r.share} of the company</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="small quiet" style={{ marginTop: 32 }}>{HIRING ? "Pay is a year, before tax." : "Pay is what we expect to offer, a year, before tax. It may change before a role opens."} Don’t see yours? <Link className="link" href="/contact">Get in touch</Link></p>
    </Read>
  );
}
