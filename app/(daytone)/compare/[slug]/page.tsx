import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Read } from "@/components/daytone/read";
import { COMPARES, READ } from "@/lib/compare";
import { sharing } from "@/lib/share";

type Props = { params: Promise<{ slug: string }> };
// Every one is built ahead, so there is nothing to wait for and no placeholder to show.
export const instant = false;
export const generateStaticParams = () => COMPARES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = COMPARES.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.about, openGraph: sharing(`compare-${c.slug}`, `Daytone or ${c.name}?`) } : {};
}

export default async function ComparePage({ params }: Props) {
  const { slug } = await params;
  const c = COMPARES.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <Read over={<Link href="/compare">Compare</Link>} title={`Daytone or ${c.name}?`} lead={c.short}>
      <div className="pair">
        <div><h2>Pick {c.name} if</h2><ul>{c.them.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>Pick Daytone if</h2><ul>{c.us.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <h2>Side by side</h2>
      <div className="result glass">
        <table>
          <thead><tr><th scope="col"><span className="sr">What</span></th><th scope="col">Daytone</th><th scope="col">{c.name}</th></tr></thead>
          <tbody>{c.rows.map(([what, ours, theirs]) => <tr key={what}><th scope="row">{what}</th><td>{ours}</td><td>{theirs}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="small quiet">We make Daytone, and we haven’t tested the two side by side. Facts about {c.name} were read on {READ}: {c.source.map(([name, href]) => <a key={href} href={href}>{name}</a>)}. Prices change, so check there too.</p>
      <div className="others">
        <h2>More comparisons</h2>
        <div className="cards">
          {COMPARES.filter((o) => o !== c).slice(0, 3).map((o) => <Link key={o.slug} href={`/compare/${o.slug}`} style={{ "--hue": `var(--day-${o.hue})` } as React.CSSProperties}><p>{o.name}</p></Link>)}
        </div>
      </div>
    </Read>
  );
}
