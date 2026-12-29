import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Read } from "@/components/daytone/read";
import { POSTS } from "@/lib/posts";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
// Every one is built ahead, so there is nothing to wait for and no placeholder to show.
export const instant = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  return p ? { title: `${p.title} · Daytone`, description: p.about } : {};
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const facts = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.about, datePublished: p.date,
    url: `${SITE}/blog/${p.slug}`, author: { "@id": `${SITE}/#maker`, "@type": "Organization", name: "Daytone", url: SITE },
  };
  return (
    <Read over={<><Link href="/blog">Blog</Link> · <time dateTime={p.date}>{p.day}</time> · {p.minutes} min</>} title={p.title} lead={p.about} end={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts).replace(/</g, "\\u003c") }} />
      {p.body}
      <div className="others">
        <h2>Read next</h2>
        <div className="cards two">
          {POSTS.filter((o) => o !== p).slice(0, 2).map((o) => <Link key={o.slug} href={`/blog/${o.slug}`}><p>{o.title}</p></Link>)}
        </div>
      </div>
    </Read>
  );
}
