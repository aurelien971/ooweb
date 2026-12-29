import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/daytone/contact";
import { Read } from "@/components/daytone/read";
import { HIRING, POSTED, ROLES, WHERE } from "@/lib/roles";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
// Every one is built ahead, so there is nothing to wait for and no placeholder to show.
export const instant = false;
export const generateStaticParams = () => ROLES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = ROLES.find((x) => x.slug === slug);
  return r ? { title: `${r.name} · Daytone`, description: `${r.line} ${r.pay} a year and ${r.share} of the company. ${WHERE}.`, ...(HIRING ? {} : { robots: { index: false } }) } : {};
}

export default async function RolePage({ params }: Props) {
  const { slug } = await params;
  const r = ROLES.find((x) => x.slug === slug);
  if (!r) notFound();
  const list = (items: string[]) => `<ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const [from, to] = r.pay.match(/[\d,]+/g)!.map((x) => Number(x.replace(/,/g, "")));
  // what Google's job search reads; it has to say the same as the page
  const facts = {
    "@context": "https://schema.org", "@type": "JobPosting", title: r.name, datePosted: POSTED, directApply: true, url: `${SITE}/careers/${r.slug}`,
    description: `<p>${r.line}</p><p>${WHERE}. ${r.pay} a year and ${r.share} of the company.</p><p>What you’d do</p>${list(r.do)}<p>What you’d bring</p>${list(r.bring)}<p>Your first three months: ${r.first}</p>`,
    hiringOrganization: { "@type": "Organization", name: "Daytone", sameAs: SITE },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" } },
    baseSalary: { "@type": "MonetaryAmount", currency: "USD", value: { "@type": "QuantitativeValue", minValue: from, maxValue: to, unitText: "YEAR" } },
  };
  return (
    <Read over={<><Link href="/careers">Careers</Link> · {HIRING ? "Open now" : "Planned, not open yet"}</>} title={r.name} lead={r.line} end={false}>
      {HIRING && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts).replace(/</g, "\\u003c") }} />}
      <dl className="role-facts">
        <div><dt>Where</dt><dd>{WHERE}</dd></div>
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
