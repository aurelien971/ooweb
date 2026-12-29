import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { Thumb } from "@/components/daytone/thumb";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog: ways to get your time back · Daytone",
  description: "Short, useful reads for anyone who has heard of AI agents and doesn’t know where to start: what to hand over, what it saves and what to watch for.",
};

export default function Blog() {
  return (
    <Read title="Blog" lead="You’ve heard AI can do things for you. Start here.">
      <ul className="rows pictured">
        {POSTS.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`}>
              <Thumb of={p.slug} />
              <div><h2>{p.title}</h2><p className="small quiet">{p.about}</p></div>
              <div className="fact small quiet">{p.minutes} min</div>
            </Link>
          </li>
        ))}
      </ul>
    </Read>
  );
}
