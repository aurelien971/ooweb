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
    <Read wide over={<Link href="/compare">Compare</Link>} title={`Daytone or ${c.name}?`} lead={c.line}>
      <div className="pair">
        <div><h2>Pick {c.name} if</h2><ul>{c.them.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>Pick Daytone if</h2><ul>{c.us.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <div className="side">
        <table>
          <thead><tr><td></td><th scope="col">Daytone</th><th scope="col">{c.name}</th></tr></thead>
          <tbody>{c.rows.map(([what, ours, theirs]) => <tr key={what}><th scope="row">{what}</th><td data-who="Daytone">{ours}</td><td data-who={c.name}>{theirs}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="aside small quiet">We make Daytone, and we haven’t tested the two side by side. Facts about {c.name} were read on {READ}: {c.source.map(([name, href]) => <a key={href} href={href}>{name}</a>)}. Prices change, so check there too.</p>
    </Read>
  );
}
