import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  // /api/ holds POST-only AI endpoints. Crawlers find the paths in client JavaScript and
  // get a redirect plus a 405, which Search Console reports as indexing problems.
  // Nothing else needs blocking: no page uses query-string or search-result URLs, drafts live in
  // the visitor's browser (never at a URL), and CSS, JS, fonts, and images must stay crawlable.
  // The AdSense crawler gets its own group, so it ignores the "*" group and may read every page.
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: "Mediapartners-Google", allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
