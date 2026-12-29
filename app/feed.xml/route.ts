import { POSTS } from "@/lib/posts";
import { SITE } from "@/lib/site";

// The blog as a feed (RSS), for readers and for search engines that follow one.
const safe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const item = (p: (typeof POSTS)[number]) =>
  `<item><title>${safe(p.title)}</title><link>${SITE}/blog/${p.slug}</link><guid>${SITE}/blog/${p.slug}</guid><description>${safe(p.about)}</description><pubDate>${new Date(p.date).toUTCString()}</pubDate></item>`;
const FEED = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Daytone blog</title><link>${SITE}/blog</link><description>Handing boring computer jobs to your Mac.</description><language>en-gb</language><atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${POSTS.map(item).join("\n")}
</channel></rss>
`;

export function GET() {
  return new Response(FEED, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
