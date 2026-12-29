import type { MetadataRoute } from "next";
import { CASES } from "@/lib/cases";
import { POSTS } from "@/lib/posts";
import { COMPARES } from "@/lib/compare";
import { GUIDES } from "@/lib/guides";
import { HIRING, ROLES } from "@/lib/roles";
import { SITE } from "@/lib/site";

// The pages to be found. Leave out anything with "noindex" (login, welcome, console).
const PAGES = [
  "", "/what-is-daytone", "/use-cases", ...CASES.map((c) => `/use-cases/${c.slug}`), "/compare", ...COMPARES.map((c) => `/compare/${c.slug}`), "/pricing", "/questions",
  "/guides", ...GUIDES.map((g) => `/guides/${g.slug}`), "/how-we-measure", "/changelog", "/press",
  "/blog", ...POSTS.map((p) => `/blog/${p.slug}`), "/careers", ...(HIRING ? ROLES.map((r) => `/careers/${r.slug}`) : []), "/contact", "/enterprise", "/privacy", "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({ url: `${SITE}${page}` }));
}
