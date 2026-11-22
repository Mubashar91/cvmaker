import { sectionSitemap } from "@/lib/sitemap-sections";
export const dynamic = "force-static";
export function GET() { return sectionSitemap("templates"); }
