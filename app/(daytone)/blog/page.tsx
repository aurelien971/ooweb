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
    <Read title="Blog" lead="Short reads on getting your time back.">
      <ul className="rows">
        {POSTS.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`}>
              <div><h2>{p.title}</h2><p className="small quiet">{p.about}</p></div>
              <div className="fact small quiet">{p.minutes} min</div>
            </Link>
          </li>
        ))}
      </ul>
    </Read>
  );
}
