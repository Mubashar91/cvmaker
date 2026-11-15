// Word count of the main content on each template page, and a check that no paragraph is used on
// more than one of them. Run with: npx tsx scripts/check-template-content.ts
import { templates } from "../src/lib/model";
import { templateDetails } from "../src/lib/template-details";
import { templateContent } from "../src/lib/template-content";
import { templateFit } from "../src/lib/template-fit";
import { templateExtraFaqs, templateNotes } from "../src/lib/template-notes";
import { plainText } from "../src/lib/rich-text";

const MINIMUM = 900;
const words = (text: string) => plainText(text).split(/\s+/).filter(Boolean).length;
const seen = new Map<string, string>();
let failed = false;

for (const template of templates) {
  const details = templateDetails[template.id], content = templateContent[template.id], fit = templateFit[template.id], notes = templateNotes[template.id];
  const extra = templateExtraFaqs[template.id]; const faqs = [...content.faqs, fit.faq, ...(extra ? [extra] : [])];
  const paragraphs = [details.heading, details.layout, details.bestFor, content.choose, fit.ats, notes.avoid, notes.word, notes.length, notes.colour,
    ...fit.jobs.map(([role, why]) => `${role}. ${why}`), ...(content.extra ? [...content.extra.paragraphs, ...(content.extra.bullets ?? [])] : []),
    ...content.writing.map(note => note.text), ...faqs.map(faq => faq.answer)];
  const headings = [...details.features, ...(content.extra ? [content.extra.heading] : []), ...content.writing.map(note => note.heading), ...faqs.map(faq => faq.question),
    `Who it suits`, `Is ${template.name} right for you?`, `Jobs that suit ${template.name}`, `Is ${template.name} ATS-friendly?`, `Who should avoid ${template.name}`,
    `${template.name} as a Word document`, `How much fits on a ${template.name} page`, `Colour and printing in ${template.name}`];
  const total = words([...paragraphs, ...headings].join(" "));
  const problems = [total < MINIMUM ? `under ${MINIMUM} words` : "", fit.jobs.length < 4 ? "fewer than 4 jobs" : "", faqs.length < 4 ? "fewer than 4 FAQs" : ""].filter(Boolean);
  for (const paragraph of paragraphs) {
    const key = paragraph.trim().toLowerCase();
    if (seen.has(key)) problems.push(`shares a paragraph with ${seen.get(key)}: "${paragraph.slice(0, 60)}…"`); else seen.set(key, template.id);
  }
  if (problems.length) failed = true;
  console.log(`${template.id.padEnd(13)} ${String(total).padStart(5)} words  ${fit.jobs.length} jobs  ${faqs.length} FAQs${problems.length ? `  ✗ ${problems.join("; ")}` : ""}`);
}
if (failed) process.exitCode = 1; else console.log(`All ${templates.length} template pages have ${MINIMUM}+ words, 4+ jobs, 4+ FAQs, and no shared paragraphs.`);
