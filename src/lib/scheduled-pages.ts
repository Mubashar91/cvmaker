/**
 * Pages that go live on a set date. This is the one place to change a go-live date.
 *
 * The site is a static export, so "live" is decided when the site is built: a page is part of
 * the build (its route, sitemap entry, and every internal link to it) only once its date has
 * started in Asia/Karachi. `.github/workflows/daily-rebuild.yml` rebuilds production every day
 * at 00:30 Karachi time, so each page appears on its date without anyone deploying by hand.
 *
 * Preview: `npm run dev`, or a build with SHOW_SCHEDULED=1 (set it on Vercel for Preview
 * deployments only), includes every scheduled page, marked noindex with a "Scheduled" banner.
 * PUBLISH_NOW=YYYY-MM-DD (or an ISO time) builds the site as it will look on that date.
 */
export interface ScheduledPage {
  kind: "landing" | "cv-example" | "tip";
  slug: string;
  path: string;
  /** Page title without the " | Folio" suffix: 52 characters at most. */
  title: string;
  /** Meta description: 120 to 155 characters. */
  description: string;
  /** Go-live date, YYYY-MM-DD, starting at 00:00 Asia/Karachi. */
  publishAt: string;
}

const landing = (slug: string, publishAt: string, title: string, description: string): ScheduledPage => ({ kind: "landing", slug, path: `/${slug}/`, title, description, publishAt });
const example = (slug: string, publishAt: string, title: string, description: string): ScheduledPage => ({ kind: "cv-example", slug, path: `/cv-examples/${slug}/`, title, description, publishAt });

const tip = (slug: string, publishAt: string, title: string, description: string): ScheduledPage => ({ kind: "tip", slug, path: `/tips/${slug}/`, title, description, publishAt });

export const scheduledPages: readonly ScheduledPage[] = [
  landing("google-docs-cv-template", "2026-11-16", "Google Docs Resume Template — Free, Editable CV",
    "A free Google Docs resume template: download the editable file, open it in Google Docs, and adapt a full worked example. Or build a PDF in the CV maker."),
  landing("harvard-cv-template", "2026-11-16", "Harvard Resume Template — Free Harvard-Style CV",
    "A free Harvard-style resume template with a full worked example: education first, plain serif type, and one column. Edit it online or download Word."),
  landing("cv-template-word", "2026-11-19", "CV Template Word (UK) — Free Editable .docx CV",
    "A free UK CV template for Word: download an editable .docx with a full A4 example, change it in Microsoft Word, or build a designed PDF online instead."),
  landing("resume-template-word", "2026-11-19", "Microsoft Word Resume Template — Free Download",
    "A free Microsoft Word resume template for US jobs: download an editable .docx with a complete example, switch it to Letter size, and make it your own."),
  landing("personal-statement-examples", "2026-11-23", "CV Personal Statement Examples — 18 for UK Jobs",
    "18 CV personal statement examples by job and career stage, a template you can follow, what to leave out, and a free builder for writing your own."),
  landing("cv-format-pakistan", "2026-11-23", "CV Format in Word (Pakistan) — Free Pakistani CV",
    "Pakistani CV format with a free Word download: a full example CV, what to include for private and government jobs, and how to list Matric and FSc."),
  landing("uae-cv-format", "2026-11-26", "UAE CV Format — Dubai CV Example & Free Template",
    "UAE CV format with a full Dubai CV example: visa status, notice period, photo, languages, and length, plus a free template you can edit and download."),
  landing("teacher-cv-format", "2026-11-30", "Teacher CV Format — Example for Pakistani Schools",
    "Teacher CV format for schools in Pakistan, with a full example: B.Ed and M.Ed, classes and subjects taught, results, and a free Word download."),
  example("teaching-assistant", "2026-12-03", "Teaching Assistant CV Example — Free Template & Tips",
    "A teaching assistant CV example with a SEND-focused profile, classroom experience, and safeguarding training. Edit it free and download a PDF."),
  example("chef", "2026-12-10", "Chef CV Example — Free Template & Writing Tips",
    "A chef CV example with kitchen experience, food hygiene certificates, and menu achievements, plus skills and tips. Edit it free and download a PDF."),
  example("electrician", "2026-12-14", "Electrician CV Example — Free Template & Tips",
    "An electrician CV example with NVQ Level 3, 18th Edition, and an ECS card, plus site experience and skills for UK jobs. Edit free and download a PDF."),
  example("apprentice", "2026-12-14", "Apprentice CV Example — Free Template & Writing Tips",
    "An apprentice CV example for school leavers: GCSEs, work experience, and practical skills that suit apprenticeship applications. Edit free, download a PDF."),
  // Blog posts under /tips/. Their content is in src/lib/guides-scheduled.ts.
  tip("how-to-write-a-cv", "2026-11-21", "How to Write a CV: Step-by-Step Guide + Example",
    "How to write a CV for UK jobs, step by step: what to include, the order to put it in, a full worked example, and links to a guide for every section."),
  tip("cv-references", "2026-11-25", "CV References: Work References + Referee Examples",
    "CV references explained: who to ask for a work reference, whether to list referees, and CV referee examples you can copy for a CV or application form."),
  tip("hobbies-and-interests-on-a-cv", "2026-11-28", "Hobbies and Interests on a CV: Examples That Work",
    "Hobbies and interests CV examples for students, graduates, and experienced applicants, plus when to include the section and which interests to leave out."),
  tip("how-to-write-a-resume", "2026-12-02", "How to Write a Resume for a Job: Steps + Example",
    "How to write a resume for a job in the US: the sections employers expect, how to write each one, a full worked example, and what to check before applying."),
  tip("resume-with-no-experience", "2026-12-05", "Resume With No Experience: What to Put + Example",
    "What to put on a resume with no experience: the sections to use, a teenager resume example with no work experience, and how to describe what you've done."),
  tip("it-skills-on-a-cv", "2026-12-09", "IT Skills on a CV: Examples and How to List Them",
    "CV IT skills examples for office, technical, and student CVs: which computer skills to list, how to show your level, and where the section should go."),
  tip("skills-based-cv", "2026-12-12", "Skills-Based CV: Example, Template and When to Use",
    "A skills-based CV example with the full layout explained: when a skill-based CV beats a chronological one, how to write each skill section, and the risks."),
  tip("cv-structure", "2026-12-16", "CV Structure: The Right Order for Every Section",
    "CV structure for UK jobs: the standard order of sections, how the structure changes for students and career changers, and a worked example of each layout."),
  tip("personal-statement-word-count", "2026-12-19", "Personal Statement Word Count: CV, UCAS and Jobs",
    "Personal statement word count for a CV, UCAS, and job application forms, with a worked example cut from 140 words to 70 and tips for trimming your own."),
  tip("cv-summary-examples", "2026-12-23", "CV Summary: 10 Personal Summary Examples for UK CVs",
    "CV summary examples for 10 situations, from school leaver to senior manager: how to write a personal summary in three sentences, and what to leave out."),
  example("computer-science-co-op", "2027-01-28", "Computer Science Co-op Resume Example (Canada)",
    "A computer science co-op resume example for Canada: class projects with your own part in them, courses, skills, and the work term you want. Edit it free."),
];

const KARACHI_OFFSET = "+05:00";
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** The moment a page goes live: midnight at the start of its date in Asia/Karachi. */
export function publishInstant(date: string): Date {
  if (!DATE.test(date)) throw new Error(`publishAt must be YYYY-MM-DD, got "${date}"`);
  return new Date(`${date}T00:00:00${KARACHI_OFFSET}`);
}

/** datePublished for structured data: the real go-live moment, never earlier. */
export function publishedISO(date: string): string { return `${date}T00:00:00${KARACHI_OFFSET}`; }

/** "Now" for this build. PUBLISH_NOW lets a build show the site as it will be on another date. */
export function buildNow(): Date {
  const override = process.env.PUBLISH_NOW?.trim();
  if (!override) return new Date();
  const now = new Date(DATE.test(override) ? `${override}T00:00:00${KARACHI_OFFSET}` : override);
  if (Number.isNaN(now.getTime())) throw new Error(`PUBLISH_NOW is not a valid date: "${override}"`);
  return now;
}

/** Development, or a preview build with SHOW_SCHEDULED=1, shows pages before their date. */
export function showScheduled(): boolean {
  return process.env.NODE_ENV === "development" || process.env.SHOW_SCHEDULED === "1";
}

export function scheduledPage(path: string): ScheduledPage | undefined { return scheduledPages.find(page => page.path === path); }

/** True for every unscheduled page, and for a scheduled page once its date has started. */
export function isLive(path: string, now: Date = buildNow()): boolean {
  const page = scheduledPage(path);
  return !page || publishInstant(page.publishAt) <= now;
}

/** Whether this build includes the page (and links to it): live, or a preview build. */
export function isVisible(path: string): boolean { return isLive(path) || showScheduled(); }

/** A scheduled page this build shows before its date; such a page is noindex and bannered. */
export function isEarlyPreview(path: string): boolean { return !isLive(path) && showScheduled(); }

export function scheduled(path: string): ScheduledPage {
  const page = scheduledPage(path);
  if (!page) throw new Error(`Not a scheduled page: ${path}`);
  return page;
}
