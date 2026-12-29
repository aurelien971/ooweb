import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/daytone/contact";
import { Read } from "@/components/daytone/read";
import { HIRING, ROLES } from "@/lib/roles";

type Props = { params: Promise<{ slug: string }> };
// Every one is built ahead, so there is nothing to wait for and no placeholder to show.
export const instant = false;
export const generateStaticParams = () => ROLES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = ROLES.find((x) => x.slug === slug);
  return r ? { title: `${r.name} · Daytone`, description: `${r.line} ${r.pay} a year and ${r.share} of the company.`, ...(HIRING ? {} : { robots: { index: false } }) } : {};
}

export default async function RolePage({ params }: Props) {
  const { slug } = await params;
  const r = ROLES.find((x) => x.slug === slug);
  if (!r) notFound();
  return (
    <Read over={<><Link href="/careers">Careers</Link> · {HIRING ? "Open now" : "Planned, not open yet"}</>} title={r.name} lead={r.line} end={false}>
      <dl className="role-facts">
        <div><dt>{HIRING ? "Pay" : "Expected pay"}</dt><dd>{r.pay}</dd></div>
        <div><dt>Your share</dt><dd>{r.share}</dd></div>
      </dl>
      <div className="pair">
        <div><h2>What you’d do</h2><ul>{r.do.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>What you’d bring</h2><ul>{r.bring.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <h2>Your first three months</h2>
      <p>{r.first}</p>
      <h2>{HIRING ? "Apply" : "Put your name down"}</h2>
      <p>{HIRING ? "A few short answers. No cover letter." : "We’ll write to you when this role opens. No cover letter needed."}</p>
      <Contact role={r.name} hiring={HIRING} />
    </Read>
  );
}
