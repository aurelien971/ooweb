import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Everyone may read the site, AI assistants included. The sign-in pages are not blocked here on purpose: they carry a
// "noindex" of their own, and a reader that is blocked would never see it.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
