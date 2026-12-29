import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// The pages to be found. Leave out anything with "noindex" (login, welcome, console).
const PAGES = ["", "/enterprise", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({ url: `${SITE}${page}` }));
}
