// Public professional details supplied by the site owner in their CV.
// Keep the original CV, phone number, and street address out of public assets.
export const siteOperator = {
  name: "Muhammad Mubashar Shahzad",
  role: "Frontend Developer",
  country: "Pakistan",
  email: "mmubasharshahzad40@gmail.com",
  education: "Bachelor of Information Technology (BIT)",
  university: "University of Education, Lahore",
  educationDates: "2021–2024",
  skills: ["React", "Vue.js", "JavaScript", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Webflow"],
  // Public profile URLs (LinkedIn, GitHub, portfolio). Used as schema.org `sameAs` so search engines
  // can connect the guides' author to the same person elsewhere. Add full https:// URLs only.
  profiles: [] as readonly string[],
} as const;

export const informationPages = [
  { path: "/about/", label: "About us", title: "About Folio: The Free CV Maker and Who Runs It", description: "Meet Muhammad Mubashar Shahzad, the frontend developer behind Folio. Learn about his experience, education, and the principles behind this free CV maker." },
  { path: "/contact/", label: "Contact", title: "Contact Folio — CV Maker Support & Feedback", description: "Contact Folio’s maintainer for help with the CV maker, bug reports, writing-guide corrections, privacy questions, or feedback about the website." },
  { path: "/editorial-policy/", label: "Editorial standards", title: "Editorial Standards, Sources & Corrections", description: "How Folio approaches CV writing guides, fictional examples, sources, corrections, software assistance, and the separation of advertising from content." },
  { path: "/privacy/", label: "Privacy", title: "Privacy Policy — How Folio Handles Your CV", description: "Understand Folio’s on-device CV processing, optional browser drafts, contact emails, hosting requests, and current advertising and cookie practices." },
  { path: "/terms/", label: "Terms of use", title: "Terms of Use for the Folio Free CV Maker and Guides", description: "Read the terms for using Folio’s free CV maker, templates, downloads, and writing guides, including your responsibilities and the limits of the service." },
] as const;
export type InformationPath = typeof informationPages[number]["path"];
export function informationPage(path: InformationPath) { return informationPages.find(page => page.path === path)!; }

export function contactEmailLink(subject = "Folio website enquiry") {
  return `mailto:${siteOperator.email}?subject=${encodeURIComponent(subject)}`;
}
