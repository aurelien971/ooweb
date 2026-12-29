import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Read } from "@/components/daytone/read";
import { Shot } from "@/components/daytone/shot";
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
    <Read wide over={<Link href="/use-cases">Use cases</Link>} title={c.name} lead={c.line}>
      <Shot job={c} />
      <ol className="steps">
        {c.does.map((x, i) => <li key={x}><span aria-hidden="true">{i + 1}</span>{x}</li>)}
      </ol>
      <p className="aside small quiet">{c.know} The names and numbers in the film are made up.</p>
      <div className="next">
        <h2>More to hand over</h2>
        <div className="tiles few">
          {others.map((o) => (
            <Link key={o.slug} href={`/use-cases/${o.slug}`} style={{ "--hue": `var(--day-${o.hue})` } as React.CSSProperties}><ThinIcon name={o.icon} /><span className="small">{o.name}</span></Link>
          ))}
        </div>
      </div>
    </Read>
  );
}
