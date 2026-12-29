import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog: ways to get your time back · Daytone",
  description: "Short, useful reads on handing boring computer work to your Mac: what to start with, what it really saves and when you don’t need AI.",
};

export default function Blog() {
  return (
    <Read wide title="Blog" lead="Short reads on getting your time back.">
      <div className="cards">
        {POSTS.map((p, i) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} style={{ "--hue": `var(--day-${[9, 6, 1][i % 3]})` } as React.CSSProperties}>
            <h2>{p.title}</h2>
            <p className="quiet">{p.about}</p>
            <p className="small quiet"><time dateTime={p.date}>{p.day}</time> · {p.minutes} min</p>
          </Link>
        ))}
      </div>
    </Read>
  );
}
