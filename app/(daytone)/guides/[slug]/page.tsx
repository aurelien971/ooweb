import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Read } from "@/components/daytone/read";
import { Article } from "@/components/daytone/article";
import { Shot } from "@/components/daytone/shot";
import { CASES } from "@/lib/cases";
import { CHECKED, GUIDES } from "@/lib/guides";
import { sharing } from "@/lib/share";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
// Every one is built ahead, so there is nothing to wait for and no placeholder to show.
export const instant = false;
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  return g ? { title: `${g.title} · Daytone`, description: g.about, openGraph: sharing(`guide-${g.slug}`, g.title) } : {};
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const at = GUIDES.indexOf(g);
  const next = GUIDES[(at + 1) % GUIDES.length];
  const job = CASES.find((c) => c.slug === g.shot);
  const maker = { "@id": `${SITE}/#maker`, "@type": "Organization", name: "Daytone", url: SITE };
  const facts = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "TechArticle", headline: g.title, description: g.about, dateModified: CHECKED, url: `${SITE}/guides/${g.slug}`, author: maker, about: { "@id": `${SITE}/#app` } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Guides", item: `${SITE}/guides` }, { "@type": "ListItem", position: 2, name: g.title }] },
    ],
  };
  return (
    <Read wide={!!job} over={<Link href="/guides">Guides</Link>} title={g.title} lead={g.line}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts).replace(/</g, "\\u003c") }} />
      {job && <Shot job={job} />}
      <Article intro={g.intro} parts={g.parts} />
      <div className="next">
        <h2>Read next</h2>
        <ul className="rows"><li><Link href={`/guides/${next.slug}`}><div>{next.title}</div><div className="fact small quiet">{next.line}</div></Link></li></ul>
      </div>
      <p className="aside small quiet">Checked in the app on <time dateTime={CHECKED}>29 December 2026</time>. <Link href="/guides">All guides</Link></p>
    </Read>
  );
}
