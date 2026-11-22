import { sitemapIndex } from "@/lib/sitemap-sections";
// Built once per deploy. Section sitemaps list only pages this build publishes, so a scheduled
// page joins its section on the first daily rebuild after its go-live date (see scheduled-pages.ts).
export const dynamic = "force-static";
export function GET() { return sitemapIndex(); }
