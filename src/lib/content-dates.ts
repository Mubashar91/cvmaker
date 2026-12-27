import { scheduledPage } from "./scheduled-pages";

// Baseline reflects the last recorded editorial release, not the current build date.
const baseline = "2026-11-11";
const changes: Record<string, string> = {
  // 22 Nov 2026 indexing pass: new copy on these pages (see SEO-PLAN-6-MONTH.md).
  "/": "2026-11-22",
  "/templates/category/modern/": "2026-11-22",
  "/templates/category/professional/": "2026-11-22",
  "/templates/category/with-photo/": "2026-11-22",
  "/resume-bullet-point-generator/": "2026-11-22",
  "/resume-objective-generator/": "2026-11-22",
  // 27 Dec 2026 AdSense check: these pages now describe the current advertising.
  "/about/": "2026-12-27",
  "/terms/": "2026-12-27",
  "/editorial-policy/": "2026-12-27",
  "/ai-cv-job-match/": "2026-11-15",
  "/resume-keyword-checker/": "2026-11-15",
  "/tips/write-a-clear-profile/": "2026-11-15",
  "/tips/canadian-resume-format/": "2026-11-15",
  "/tips/uk-cv-format/": "2026-11-15",
  "/tips/us-first-job-resume/": "2026-11-15",
  "/tips/describe-your-experience/": "2026-11-15",
  "/tips/choose-your-template/": "2026-11-15",
  "/tips/keep-it-focused/": "2026-11-15",
  "/tips/before-you-send/": "2026-11-15",
  "/cv-format-pakistan/": "2026-11-15",
  "/uae-cv-format/": "2026-11-15",
  "/cv-examples/retail-assistant/": "2026-11-14",
  "/tips/us-resume-format/": "2026-11-14",
  "/templates/category/simple/": "2026-11-14",
  "/cv-examples/accountant/": "2026-11-14",
  "/cv-examples/receptionist/": "2026-11-14",
  "/cv-examples/customer-service/": "2026-11-14",
  "/cv-examples/project-manager/": "2026-11-14",
  "/cv-examples/administrator/": "2026-11-14",
  "/cv-with-no-experience/": "2026-11-14",
  "/cv-examples/nurse/": "2026-11-14",
  "/cover-letter-maker/": "2026-11-14",
  "/resume-summary-builder/": "2026-11-14",
  "/cv-maker-for-students/": "2026-11-14",
  "/templates/category/ats-friendly/": "2026-11-14",
  "/templates/student/": "2026-11-14",
  "/templates/academic/": "2026-11-14",
  "/templates/clarity/": "2026-11-14",
  "/cv-examples/": "2026-11-14",
  "/templates/": "2026-11-22",
  "/templates/category/student/": "2026-11-12",
  "/tips/common-cv-mistakes/": "2026-11-12",
  "/tips/free-resume-builder-without-payment/": "2026-11-12",
  "/tips/ai-cv-maker-vs-template-builder/": "2026-11-12",
  "/tips/improve-cv-bullet-points-with-ai/": "2026-11-12",
  "/tips/australian-resume-format/": "2026-11-12",
  "/cv-examples/teacher/": "2026-11-14",
  "/privacy/": "2026-12-27",
};
// Every template page gained its "who should avoid", Word, page-length, and colour notes on this date.
const templatePagesUpdated = "2026-11-15";
const isTemplatePage = (path: string) => /^\/templates\/[a-z-]+\/$/.test(path);
// Every CV example gained its full CV as text, "why this CV works" notes, and a job-specific FAQ.
const examplePagesUpdated = "2026-11-22";
const isExamplePage = (path: string) => /^\/cv-examples\/[a-z-]+\/$/.test(path);

/** Last substantive change. A scheduled page is never dated before it goes live. */
export function contentModified(path: string): string {
  const recorded = changes[path] || baseline;
  const sectionDate = isTemplatePage(path) ? templatePagesUpdated : isExamplePage(path) ? examplePagesUpdated : "";
  const changed = sectionDate > recorded ? sectionDate : recorded;
  const published = scheduledPage(path)?.publishAt;
  return published && published > changed ? published : changed;
}
