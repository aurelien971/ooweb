import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Read } from "@/components/daytone/read";
import { ThinIcon } from "@/components/daytone/thin";
import { CASES } from "@/lib/cases";

type Props = { params: Promise<{ slug: string }> };
// Every one is built ahead, so there is nothing to wait for and no placeholder to show.
export const instant = false;
export const generateStaticParams = () => CASES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.about } : {};
}

export default async function UseCase({ params }: Props) {
  const { slug } = await params;
  const at = CASES.findIndex((x) => x.slug === slug);
  if (at < 0) notFound();
  const c = CASES[at];
  const others = [1, 2, 3].map((n) => CASES[(at + n) % CASES.length]);
  return (
    <Read over={<Link href="/use-cases">Use cases</Link>} title={c.name} lead={c.about}>
      <div className="say glass">
        <p>{c.say}</p>
        <span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.500 7.500 8 3l4.500 4.500" /></svg></span>
      </div>
      <div className="pair">
        <div><h2>What it may ask you</h2><ul>{c.asks.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>What it does</h2><ol>{c.does.map((x) => <li key={x}>{x}</li>)}</ol></div>
      </div>
      <h2>{c.get}</h2>
      <div className="result glass">
        <table>
          <thead><tr>{c.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{c.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="small quiet">An example, with made-up details.</p>
      <h2>Good to know</h2>
      <p>{c.know}</p>
      <div className="others">
        <h2>More to hand over</h2>
        <div className="cards">
          {others.map((o) => (
            <Link key={o.slug} href={`/use-cases/${o.slug}`} style={{ "--hue": `var(--day-${o.hue})` } as React.CSSProperties}><ThinIcon name={o.icon} /><p>{o.name}</p></Link>
          ))}
        </div>
      </div>
    </Read>
  );
}
