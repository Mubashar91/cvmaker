import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, LockKeyhole } from "lucide-react";
import { Header, Footer } from "@/components/site-chrome";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { RichText } from "@/components/rich-text";
import { StartCVButton } from "@/components/start-cv-button";
import { StructuredData } from "@/components/structured-data";
import { templates } from "@/lib/model";
import { noindexTemplates, templateDetails } from "@/lib/template-details";
import { templateContent } from "@/lib/template-content";
import { templateFit } from "@/lib/template-fit";
import { templateExtraFaqs, templateNotes } from "@/lib/template-notes";
import { collectionPath, templateCollections } from "@/lib/template-collections";
import { DETAIL_PREVIEW_SIZES, previewSrcSet, templatePreview } from "@/lib/previews";
import { templateSchema } from "@/lib/structured-data";
import { examplesForTemplate } from "@/lib/cv-examples";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return templates.map(template => ({ slug: template.id })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = templates.find(t => t.id === slug);
  if (!template) return {};
  return pageMetadata({ title: templateContent[template.id].seoTitle ?? `Free ${template.name} CV Template — Edit & Download PDF`, description: templateDetails[template.id].description, path: `/templates/${slug}/`, image: `/social/${slug}.png`, noIndex: noindexTemplates.includes(template.id) });
}

export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = templates.find(t => t.id === slug);
  if (!template) notFound();
  const details = templateDetails[template.id];
  const content = templateContent[template.id]; const fit = templateFit[template.id]; const notes = templateNotes[template.id];
  const relatedCollections = templateCollections.filter(collection => collection.templates.includes(template.id));
  // Examples built on this template first, then a per-template rotation, so every template page
  // links to at least three example CVs and different pages link to different ones.
  const examplesHere = examplesForTemplate(template.id);
  // The three templates of the same style that follow this one in the list, wrapping round. Every
  // template is then linked from exactly three others in its style; scoring columns and photo as
  // well left some designs (Gazette, Tide, Portrait) with no links from other template pages.
  const position = templates.findIndex(item => item.id === template.id);
  const after = (other: typeof templates[number]) => (templates.indexOf(other) - position + templates.length) % templates.length;
  const other = templates.filter(item => item.id !== template.id).sort((a, b) => Number(b.style === template.style) - Number(a.style === template.style) || after(a) - after(b)).slice(0, 3);

  return <><Header /><main id="main-content">
    <StructuredData data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "CV templates", path: "/templates/" }, { name: `${template.name} CV template`, path: `/templates/${slug}/` }])} />
    <StructuredData data={templateSchema(template.id)} />

    <section className="template-detail-hero"><div className="container template-detail-grid">
      <div className="template-detail-copy">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "CV templates", href: "/templates/" }, { name: template.name }]} />
        <p className="template-detail-kind">{details.category} · {template.style}</p>
        <h1>{content.h1 ?? `Free ${template.name} CV template`}</h1>
        <p className="template-detail-description">{details.heading}</p>
        <p>{details.layout}</p>
        <ul className="check-list">{details.features.map(feature => <li key={feature}><Check size={18} />{feature}</li>)}</ul>
        <StartCVButton template={template.id} className="button accent large">Use the {template.name} template</StartCVButton>
        <span className="template-detail-privacy"><LockKeyhole size={14} />Free PDF and Word download. No sign-up.</span>
      </div>
      <figure className="template-detail-example"><img src={templatePreview(template.id)} srcSet={previewSrcSet(templatePreview(template.id))} sizes={DETAIL_PREVIEW_SIZES} alt={`${template.name} CV template example with ${details.features[0].toLowerCase()}`} width={953} height={1348} fetchPriority="high" /><figcaption>Fictional example · A4 PDF · your CV starts blank</figcaption></figure>
    </div></section>

    <section className="section template-detail-information"><div className="container info-grid">
      <article><h2>Who it suits</h2><p>{details.bestFor}</p></article>
      <article><h2>Is {template.name} right for you?</h2><p>{content.choose}</p></article>
    </div></section>

    <section className="section template-detail-information template-fit"><div className="container info-grid">
      <article><h2>Jobs that suit {template.name}</h2><ul className="fit-jobs">{fit.jobs.map(([role, why]) => <li key={role}><strong>{role}.</strong> {why}</li>)}</ul></article>
      <article><h2>Is {template.name} ATS-friendly?</h2><p>{fit.ats}</p></article>
    </div></section>

    <section className="section template-detail-information template-avoid"><div className="container info-grid">
      <article><h2>Who should avoid {template.name}</h2><p>{notes.avoid}</p></article>
      <article><h2>{template.name} as a Word document</h2><p>{notes.word}</p></article>
    </div></section>

    <section className="section template-detail-information template-practical"><div className="container info-grid">
      <article><h2>How much fits on a {template.name} page</h2><p>{notes.length}</p></article>
      <article><h2>Colour and printing in {template.name}</h2><p>{notes.colour}</p></article>
    </div></section>

    {content.extra && <section className="section template-extra" id={content.extra.id}><div className="container"><div className="article"><h2>{content.extra.heading}</h2>{content.extra.paragraphs.map((text, index) => <p key={index}><RichText text={text} /></p>)}{content.extra.bullets && <ul>{content.extra.bullets.map(point => <li key={point}>{point}</li>)}</ul>}</div></div></section>}

    <section className="section template-writing"><div className="container">
      <div className="section-head"><div><h2>Writing for the {template.name} layout.</h2><p>Practical notes that follow from how this template places your name, sections, and dates.</p></div></div>
      <div className="writing-grid">{content.writing.map(note => <article key={note.heading}><h3>{note.heading}</h3><p>{note.text}</p></article>)}</div>
    </div></section>

    <section className="section template-faq"><div className="container faq-grid">
      <div><h2>Questions about {template.name}.</h2><p>Specific to this layout. The <Link href="/templates/">template catalogue</Link> answers the general ones.</p></div>
      <FaqList faqs={[...content.faqs, fit.faq, ...(templateExtraFaqs[template.id] ? [templateExtraFaqs[template.id]!] : [])]} />
    </div></section>

    <section className="section related-templates"><div className="container">
      <div className="section-head"><div><h2>Compare a few more styles.</h2></div><Link className="text-link" href="/templates/">View all {templates.length} templates <ArrowUpRight size={15} /></Link></div>
      <div className="related-template-grid">{other.map(t => <Link key={t.id} href={`/templates/${t.id}/`} className="related-template"><span className="template-sheet"><img src={templatePreview(t.id)} srcSet={previewSrcSet(templatePreview(t.id))} sizes="(max-width: 640px) 45vw, 380px" alt={`${t.name} CV template preview`} width={953} height={1348} loading="lazy" decoding="async" /></span><span className="related-name">{t.name} <ArrowUpRight size={17} /></span><span className="template-note">{t.note}</span></Link>)}</div>
    </div></section>

    {relatedCollections.length + examplesHere.length > 0 && <section className="section collection-section"><div className="container">
      <h2 className="related-collections-title">Explore this kind of CV.</h2>
      <div className="related-collection-links">
        {relatedCollections.map(collection => <Link key={collection.slug} href={collectionPath(collection.slug)} className="button outline">{collection.name} templates<ArrowUpRight size={15} /></Link>)}
        {examplesHere.map(example => <Link key={example.slug} href={`/cv-examples/${example.slug}/`} className="button outline">{example.job} CV example<ArrowUpRight size={15} /></Link>)}
      </div>
    </div></section>}
  </main><Footer /></>;
}
