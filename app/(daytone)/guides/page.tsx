import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { GUIDES } from "@/lib/guides";
import "@/components/daytone/plain.css";

export const metadata: Metadata = {
  title: "Daytone guides: set up, show, fix",
  description: "Short guides to Daytone for Mac: set up your first task, show it once, see what it works with, and fix a task that went wrong.",
};

export default function Guides() {
  return (
    <Read title="Guides" lead="Each one takes a minute or two.">
      <div className="plain">
        <ul className="list">{GUIDES.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link><p className="quiet">{g.line}</p></li>)}</ul>
      </div>
    </Read>
  );
}
