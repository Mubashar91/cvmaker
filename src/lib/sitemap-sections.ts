import { contentModified } from "./content-dates";
import { templates } from "./model";
import { tips } from "./tips";
import { collectionPath, templateCollections } from "./template-collections";
import { noindexTemplates } from "./template-details";
import { informationPages } from "./site-info";
import { cvExamples } from "./cv-examples";
import { landingPages, landingPath } from "./landing-pages";
import { noExperiencePage, studentPage, tools, toolsHub } from "./tools";
import { absoluteUrl, SITE_URL } from "./seo";

// The sitemap is split by page type so Search Console's Page Indexing report can be filtered
// per section (Sitemaps → open one → "See page indexing"). Only indexable, canonical pages that
// this build publishes are listed: cvExamples, landingPages, and tips already exclude scheduled
// pages before their go-live date, and noindex templates are left out.

export type SitemapSectionId = "pages" | "tools" | "templates" | "examples" | "guides";
interface SitemapEntry { path: string; images?: string[] }

// Landing pages are either a downloadable template (Word, Google Docs, Harvard) or a written guide.
const isTemplateLanding = (slug: string) => slug.includes("template");

function sectionEntries(id: SitemapSectionId): SitemapEntry[] {
  switch (id) {
    case "pages": return [{ path: "/" }, { path: studentPage.path }, { path: noExperiencePage.path }, ...informationPages.map(page => ({ path: page.path }))];
    case "tools": return [{ path: toolsHub.path }, ...tools.map(item => ({ path: item.path }))];
    case "templates": return [
      { path: "/templates/" },
      ...templates.filter(template => !noindexTemplates.includes(template.id)).map(template => ({ path: `/templates/${template.id}/`, images: [`/templates/${template.id}.webp`] })),
      ...templateCollections.map(collection => ({ path: collectionPath(collection.slug) })),
      ...landingPages.filter(page => isTemplateLanding(page.slug)).map(page => ({ path: landingPath(page.slug) })),
    ];
    case "examples": return [{ path: "/cv-examples/" }, ...cvExamples.map(example => ({ path: `/cv-examples/${example.slug}/`, images: [`/examples/${example.slug}.webp`] }))];
    case "guides": return [
      { path: "/tips/" }, ...tips.map(tip => ({ path: `/tips/${tip.slug}/` })),
      ...landingPages.filter(page => !isTemplateLanding(page.slug)).map(page => ({ path: landingPath(page.slug) })),
    ];
  }
}

export const sitemapSectionIds: readonly SitemapSectionId[] = ["pages", "tools", "templates", "examples", "guides"];
export const sitemapFile = (id: SitemapSectionId) => `/sitemap-${id}.xml`;

/** Every path listed in any section sitemap, for checks and IndexNow. */
export function sitemapPaths(): string[] { return sitemapSectionIds.flatMap(id => sectionEntries(id).map(entry => entry.path)); }

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const xmlResponse = (body: string) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });

/** A <urlset> for one section, with each page's last substantive change as lastmod. */
export function sectionSitemap(id: SitemapSectionId): Response {
  if (!SITE_URL) return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`);
  const urls = sectionEntries(id).map(entry => [
    "<url>", `<loc>${escape(absoluteUrl(entry.path)!)}</loc>`, `<lastmod>${contentModified(entry.path)}</lastmod>`,
    ...(entry.images || []).map(image => `<image:image><image:loc>${escape(absoluteUrl(image)!)}</image:loc></image:image>`),
    "</url>",
  ].join("\n"));
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>`);
}

/** The sitemap index at /sitemap.xml. Its lastmod per section is the newest page in that section. */
export function sitemapIndex(): Response {
  if (!SITE_URL) return xmlResponse(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></sitemapindex>`);
  const items = sitemapSectionIds.map(id => {
    const newest = sectionEntries(id).map(entry => contentModified(entry.path)).sort().at(-1)!;
    return `<sitemap>\n<loc>${escape(absoluteUrl(sitemapFile(id))!)}</loc>\n<lastmod>${newest}</lastmod>\n</sitemap>`;
  });
  return xmlResponse(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>`);
}
