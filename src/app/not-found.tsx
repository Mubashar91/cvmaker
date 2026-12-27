import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer } from "@/components/site-chrome";
import { templates } from "@/lib/model";
// Override the root layout's "index, follow" so the exported /_not-found/ page (served with
// HTTP 200) does not carry contradictory robots tags or the homepage title. Vercel serves the
// exported 404.html with a real 404 status for unknown paths.
export const metadata: Metadata = { title: { absolute: "Page not found | Folio" }, description: "This page does not exist on Folio. Go back to the homepage to build a CV, browse the templates, or read the CV guides.", robots: { index: false, follow: true } };

const destinations = [
  { href: "/editor/", label: "Create a CV", text: "Open the free editor and start a new CV, or import a PDF or Word file." },
  { href: "/templates/", label: "CV templates", text: `Compare all ${templates.length} free templates and download a PDF or Word file.` },
  { href: "/cv-examples/", label: "CV examples by job", text: "Complete example CVs for nurses, teachers, developers, and more." },
  { href: "/tools/", label: "Free tools", text: "Cover letter maker, keyword checker, AI CV checker, and writing helpers." },
  { href: "/tips/", label: "CV guides", text: "How to write a CV or resume for the UK, US, Canada, and Australia." },
];

export default function NotFound() {
  return <><Header /><main id="main-content" className="page-hero not-found" data-no-ads><div className="container">
    <h1>This page isn’t here.</h1>
    <p>The link may be old, or the address may have a typo. Let’s get you back to your next chapter.</p>
    <Link href="/" className="button accent large">Back to home</Link>
    <nav aria-label="Popular pages"><ul className="not-found-links">{destinations.map(item => <li key={item.href}><Link href={item.href}><strong>{item.label}</strong><span>{item.text}</span></Link></li>)}</ul></nav>
  </div></main><Footer /></>;
}
