import Link from "next/link";
import { Get } from "./get";
import { Sky } from "./sky";
import { Top } from "./top";
import { Sprite } from "@/components/sprite";
import { LATEST } from "@/lib/posts";
import "./read.css";

// Every page but the first: a title, a straight answer, then short parts. For people who want the detail, and for the
// assistants that quote it. Every line has to be true of the app today (checked in its code, 29 Dec 2026).
const PAGES: [href: string, name: string][] = [
  ["/what-is-daytone", "What is Daytone?"], ["/use-cases", "Use cases"], ["/pricing", "Pricing"], ["/compare", "Compare"], ["/questions", "Questions"], ["/guides", "Guides"], ["/blog", "Blog"], ["/changelog", "What’s new"],
  ["/careers", "Careers"], ["/how-we-measure", "How we measure"], ["/press", "Press"], ["/contact", "Get in touch"], ["/enterprise", "Companies"], ["/privacy", "Privacy"], ["/terms", "Terms"],
];
export const DOWNLOAD = "/downloads/daytone.dmg";

// `wide` uses the home page's width, for cards and side by side; `end` is the button to get the app at the foot.
export function Read({ title, lead, over, wide, end = true, children }: { title?: string; lead?: React.ReactNode; over?: React.ReactNode; wide?: boolean; end?: boolean; children: React.ReactNode }) {
  return (
    <div className={wide ? "day read wide-read" : "day read"}>
      <Sky />
      <Sprite />
      <Top download={DOWNLOAD} latest={LATEST} home={false} />
      <main>
        {over && <p className="over small quiet">{over}</p>}
        {title && <h1>{title}</h1>}
        {lead && <p className="lead">{lead}</p>}
        {children}
        {end && <div className="read-end"><Get href={DOWNLOAD}>Download for Mac</Get></div>}
      </main>
      <footer className="small">{PAGES.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}</footer>
    </div>
  );
}
