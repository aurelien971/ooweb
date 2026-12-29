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
    <Read title="Give people their evenings back" lead={HIRING
      ? `We’re hiring the founding team. ${WHERE}.`
      : "This is the founding team we plan to hire. The roles aren’t open yet. Put your name down and you’ll hear first."} end={false}>
      <ul className="rows">
        {ROLES.map((r) => (
          <li key={r.slug}>
            <Link href={`/careers/${r.slug}`}>
              <div><h2>{r.name}</h2></div>
              <div className="fact small quiet">{r.pay}</div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="aside small quiet">{HIRING ? "Pay is a year, before tax." : "Pay is what we expect to offer, a year, before tax. It may change before a role opens."} Don’t see yours? <Link href="/contact">Get in touch</Link></p>
    </Read>
  );
}
