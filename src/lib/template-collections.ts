import { emptyCV, templates, type CV, type Entry, type Section, type Template } from "./model";
import { atsSampleText } from "./generated/ats-sample-text";

type EntryData = Omit<Entry, "id">;
const entry = (title: string, organization: string, dates: string, lines: string[] = []): EntryData => ({ title, organization, dates, description: lines.join("\n") });

/**
 * A complete, fictional sample document shown in full on a collection page and openable in the
 * editor. Names, schools, and organisations are invented; the phone number is in the 555-01xx
 * range reserved for fiction and the email uses the reserved example.com domain.
 */
export interface CollectionExample {
  id: string; heading: string; intro: string; template: Template;
  person: { name: string; headline: string; location: string; phone: string; email: string };
  sectionOrder: Section[];
  summary: string; education: EntryData[]; experience: EntryData[]; projects: EntryData[];
  skills: string; languages: string; additional: { title: string; text: string };
  omit: { heading: string; items: string[] };
  downloadNote: string;
  links: { href: string; label: string }[];
  /** Text extracted from this example's real PDF export, in reading order (scripts/build-ats-sample.ts). */
  extracted?: string;
}

interface TemplateCollection {
  /** title is the visible H1; seoTitle (at most 52 characters before " | Folio") is the page title. */
  slug: string; name: string; title: string; seoTitle: string; description: string; intro: string;
  templates: readonly Template[];
  advice: { heading: string; text: string }[];
  checklist: string[];
  example?: CollectionExample;
  /** Hand-written: what each template in the collection is best for. Written for this page only. */
  picks?: { heading: string; intro: string; items: { id: Template; text: string }[] };
  /** Questions specific to this collection, shown on the page with FAQPage markup. */
  faqs?: { question: string; answer: string }[];
}

const highSchoolExample: CollectionExample = {
  id: "high-school-resume-example", template: "student",
  heading: "High school resume example for a first job",
  intro: "Jordan is a fictional high school junior applying for a first part-time job in retail or food service. There is no paid work to list, so the resume leads with school, then uses volunteering, a class project, and clear availability as evidence. Read it in full here, or open it in the editor and replace every detail with your own.",
  person: { name: "Jordan Reyes", headline: "High School Student", location: "Columbus, OH", phone: "(614) 555-0148", email: "jordan.reyes@example.com" },
  sectionOrder: ["summary", "education", "experience", "projects", "skills", "languages", "additional", "certifications"],
  summary: "High school junior looking for a part-time job in retail or food service on weekday evenings and weekends. Experienced in serving customers and handling cash as a concession stand volunteer, and helps run a Saturday food pantry shift. Reliable, punctual, and quick to learn a new routine.",
  education: [entry("High School Diploma (expected June 2028)", "Westbrook High School, Columbus, OH", "2024 – 2028", ["GPA 3.6; honor roll for three semesters.", "Relevant classes: Business Applications, Algebra II, Spanish II."])],
  experience: [
    entry("Food Pantry Volunteer", "Eastside Community Pantry", "Sep 2025 – Present", ["Help run a Saturday distribution shift for about 60 households: restocking shelves, checking visitors in, and carrying orders to cars.", "Trained two new student volunteers on the check-in sheet and food-safety rules."]),
    entry("Concession Stand Volunteer", "Westbrook High Athletic Boosters", "Fall 2025 – Present", ["Take orders and handle cash and card payments at home football games, keeping the line moving at halftime.", "Count and balance the cash box with an adult supervisor after each game."]),
  ],
  projects: [entry("School store inventory tracker", "Business Applications class project", "Spring 2026", ["Built a Google Sheets tracker for the school store’s 40 products with three classmates.", "Used two months of sales to suggest which snacks to reorder; the store adviser used the list for the next order."])],
  skills: "Skills: Customer service, cash handling, teamwork, time management\nTools: Google Sheets, Google Docs, Canva",
  languages: "English: Native\nSpanish: Conversational",
  additional: { title: "Activities and availability", text: "Junior varsity soccer: fall season, 2024 – present\nAvailability: weekday evenings from 4 p.m. (from 6 p.m. during soccer season), weekends, and full time in summer" },
  omit: {
    heading: "What to leave out without work experience",
    items: [
      "A job you didn’t have. Label volunteering and school roles as what they are, as this example does.",
      "An empty Work experience heading. Folio leaves empty sections out of the PDF and Word download.",
      "Your date of birth, a photo, your full street address, or your Social Security number. A US employer asks for what it needs later.",
      "A references list or “References available on request”. Have two names ready if you’re asked.",
      "Middle school activities and any skill you can’t point to an example for.",
    ],
  },
  downloadNote: "Opens in the Student template with every line editable. Download a PDF or an editable Word file; both use A4 paper, so if an employer asks for US Letter, change the page size in Word or Google Docs before sending.",
  links: [
    { href: "/tips/high-school-student-resume/", label: "How to write a high school resume" },
    { href: "/cv-with-no-experience/", label: "Writing a CV with no experience" },
    { href: "/cv-maker-for-students/", label: "The free CV maker for students" },
    { href: "/tips/improve-cv-bullet-points-with-ai/", label: "Improving bullet points with AI, safely" },
  ],
};

// Morgan, Lone Star Supply, Trinity Home Goods, and North Dallas Community College are fictional.
const atsExample: CollectionExample = {
  id: "ats-resume-example", template: "clarity",
  heading: "An ATS-friendly resume example, and the text a parser reads",
  intro: "Morgan's resume uses the Clarity template: one column, standard headings, and nothing but text. Underneath it is the text extracted from the downloaded PDF, line by line, so you can see the reading order an applicant tracking system actually receives.",
  person: { name: "Morgan Lee", headline: "Logistics Coordinator", location: "Dallas, TX", phone: "(214) 555-0119", email: "morgan.lee@example.com" },
  sectionOrder: ["summary", "experience", "education", "skills", "languages", "additional", "projects", "certifications"],
  summary: "Logistics coordinator with five years of experience scheduling inbound and outbound freight for a regional distributor. Track 120 to 150 shipments a week in SAP and carrier portals, resolve delivery exceptions before they reach customers, and keep on-time delivery above 97%. Looking for a senior coordinator or transportation planner role.",
  experience: [
    entry("Logistics Coordinator", "Lone Star Supply Co., Dallas, TX", "Mar 2022 – Present", ["Schedule 120 to 150 inbound and outbound shipments a week across eight regional carriers", "Kept on-time delivery above 97% for two years by rebooking at-risk loads before cut-off", "Resolve damaged or short deliveries with carriers and file freight claims, recovering $18,000 in 2025", "Maintain shipment records in SAP and send a daily exceptions report to the warehouse manager"]),
    entry("Shipping Clerk", "Lone Star Supply Co., Dallas, TX", "Jun 2020 – Feb 2022", ["Prepared bills of lading and packing lists for 40 to 60 orders a day"]),
    entry("Warehouse Associate", "Trinity Home Goods, Irving, TX", "Aug 2018 – May 2020", ["Picked, packed, and loaded orders and trained new starters on handheld scanners"]),
  ],
  education: [entry("Associate of Applied Science, Logistics and Supply Chain", "North Dallas Community College", "2016 – 2018")],
  projects: [],
  skills: "Logistics: freight scheduling, carrier management, freight claims, bills of lading\nSystems: SAP, carrier portals, Microsoft Excel (VLOOKUP, pivot tables)\nSafety: OSHA 10-Hour General Industry, forklift certified",
  languages: "English\nSpanish (conversational)",
  additional: { title: "Additional information", text: "Available for occasional weekend cover during peak season" },
  omit: { heading: "What this resume leaves out on purpose", items: ["Tables, text boxes, and side columns", "Contact details hidden in a page header or footer", "Skill bars, icons, and charts", "Creative section names such as \"My journey\"", "A photo, or any image that contains text"] },
  downloadNote: "Opens in the Clarity template with every line editable. Download a PDF with selectable text, or an editable Word file when an employer asks for one. Both use A4; for a US application, switch the Word file to Letter size before sending.",
  links: [
    { href: "/tips/ats-friendly-cv/", label: "How to make a CV ATS-friendly" },
    { href: "/ai-cv-job-match/", label: "Check your CV against a job advert" },
    { href: "/resume-keyword-checker/", label: "Free resume keyword checker" },
    { href: "/templates/clarity/", label: "Why Clarity suits applicant tracking systems" },
  ],
  extracted: atsSampleText,
};

// Rosa and the employers below are fictional.
const simpleExample: CollectionExample = {
  id: "simple-resume-example", template: "outline",
  heading: "A basic resume example in a simple template",
  intro: "Rosa's resume shows what a simple layout does best: nothing competes with the content. It's a basic resume template filled in for a bookkeeper with seven years of experience, kept to one page by choosing what to leave out.",
  person: { name: "Rosa Delgado", headline: "Full-Charge Bookkeeper", location: "Phoenix, AZ", phone: "(602) 555-0177", email: "rosa.delgado@example.com" },
  sectionOrder: ["summary", "experience", "education", "skills", "languages", "additional", "projects", "certifications"],
  summary: "Full-charge bookkeeper with seven years of experience keeping the books for construction and property businesses. Close the month within five working days, reconcile 11 bank and credit card accounts, and prepare clean files for the outside CPA. Looking for a senior bookkeeper or accounting coordinator role.",
  experience: [
    entry("Full-Charge Bookkeeper", "Desert Ridge Builders, Phoenix, AZ", "Apr 2021 – Present", ["Run accounts payable and receivable for a contractor with $14m annual revenue", "Close the month within five working days and prepare job-cost reports for project managers", "Reconcile 11 bank and credit card accounts in QuickBooks Online every month", "Cut overdue receivables by 40% by sending statements weekly instead of monthly"]),
    entry("Accounts Assistant", "Saguaro Property Management, Tempe, AZ", "Jan 2018 – Mar 2021", ["Processed rent receipts and vendor bills for 600 rental units", "Prepared 1099 forms for about 90 contractors each January"]),
  ],
  education: [entry("Certificate in Accounting", "Valley Community College", "2016 – 2017")],
  projects: [],
  skills: "Bookkeeping: accounts payable and receivable, bank reconciliations, month-end close, job costing\nSoftware: QuickBooks Online, Bill.com, Microsoft Excel\nCertification: Certified Bookkeeper (AIPB)",
  languages: "English\nSpanish (fluent)",
  additional: { title: "Additional information", text: "" },
  omit: { heading: "What a simple resume skips", items: ["A photo, unless an employer asks", "Decorative icons and skill-level bars", "Bullets longer than two lines", "An objective that repeats the summary", "Jobs older than about 15 years"] },
  downloadNote: "Opens in the Outline template with every line editable. Download a PDF to keep this exact layout, or an editable Word file, which keeps the same headings and order in one clean column. Both use A4; switch the Word file to Letter for US employers.",
  links: [
    { href: "/templates/category/ats-friendly/", label: "ATS-friendly resume templates" },
    { href: "/tips/us-resume-format/", label: "US resume format guide" },
    { href: "/templates/linear/", label: "The Linear template" },
    { href: "/resume-template-word/", label: "Microsoft Word resume template" },
  ],
};

/** The collection example as an editable CV. Ids are stable so server and client render identically. */
export function collectionExampleCV(example: CollectionExample): CV {
  const cv = emptyCV();
  cv.template = example.template;
  cv.personal = { ...cv.personal, ...example.person };
  cv.summary = example.summary; cv.skills = example.skills; cv.languages = example.languages;
  cv.additional = example.additional.text; cv.additionalTitle = example.additional.title;
  cv.sectionOrder = [...example.sectionOrder];
  const withIds = (section: string, entries: EntryData[]) => entries.map((item, index) => ({ id: `${example.id}-${section}-${index + 1}`, ...item }));
  cv.education = withIds("education", example.education); cv.experience = withIds("experience", example.experience); cv.projects = withIds("projects", example.projects);
  return cv;
}

export const templateCollections: readonly TemplateCollection[] = [
  {
    slug: "ats-friendly", name: "ATS-friendly", title: "Free ATS-Friendly CV & Resume Templates", seoTitle: "Free ATS-Friendly CV & Resume Templates — One Column",
    description: "Choose a plain, single-column CV for online applications. Compare free templates with standard headings and selectable PDF text, then edit and download.",
    intro: "When an employer uses an applicant tracking system, a straightforward document is a sensible starting point. These templates keep your contact details and experience in one reading order, use familiar headings, and export real, selectable text.",
    templates: ["linear", "clarity", "compact", "professional", "classic", "student"],
    example: atsExample,
    advice: [
      { heading: "Keep the reading order straightforward", text: "Start with [Linear](/templates/linear/) or [Clarity](/templates/clarity/) when an application asks for a simple CV. Both avoid side columns and decorative text containers; the Clarity page explains, line by line, why its layout suits applicant tracking systems. Put your job title, employer, and dates together, and use familiar labels such as Work experience, Education, and Skills." },
      { heading: "Check the employer’s instructions first", text: "Application systems differ. A template cannot guarantee a successful parse or a shortlist. If the employer requests DOCX, use that format rather than uploading a PDF. For a PDF application, select and copy text from your downloaded file to check its order, then review any fields the application fills automatically." },
      { heading: "Make relevant experience easy to find", text: "Use the employer’s terminology for skills you actually have, and support them with examples in your experience or projects. Avoid repeating keywords without context. The Review CV tab helps you check missing contact details and incomplete entries before downloading." },
    ],
    checklist: ["Follow the requested file format.", "Use standard section headings and one clear reading order.", "Include job titles, organisations, and dates as text.", "Review extracted application fields before submitting."],
  },
  {
    slug: "professional", name: "Professional", title: "Free Professional CV Templates", seoTitle: "Free Professional CV Templates — PDF & Word Download",
    description: "Find a professional CV template for business, consulting, management, or administration. Compare formal layouts, customise your details, and download free.",
    intro: "A professional CV puts the evidence first: a clear introduction, identifiable roles, and specific achievements. This collection pairs restrained typography with formal layouts for applications where a composed presentation makes sense.",
    templates: ["regent", "professional", "executive", "classic", "signature", "ledger", "heritage", "elegant"],
    advice: [
      { heading: "Choose a structure that fits your experience", text: "Professional and Regent give you a traditional single column. Executive uses a stronger introduction, while Ledger places section labels in a separate rail. Compare the actual previews and choose the document that makes your recent, relevant experience easiest to follow." },
      { heading: "Give achievements useful context", text: "For each role, explain what you did and the outcome you contributed to. Mention scope, responsibility, or reliable figures when they help. Keep claims accurate, distinguish your contribution from a team result, and avoid including confidential client information." },
      { heading: "Keep the presentation consistent", text: "Use one date format throughout, check organisation names, and give comparable roles a similar structure. A single accent colour and balanced spacing are usually enough. Review every PDF page after the final edit to catch awkward breaks or overly dense paragraphs." },
    ],
    checklist: ["Lead with recent experience relevant to the application.", "Keep employer names, titles, and dates consistent.", "Support broad claims with specific contributions.", "Check every page before sending."],
    picks: {
      heading: "Which professional template should you choose?",
      intro: "All eight keep one column and a conventional section order, so the differences are in the header and the type. Here is what each one does best.",
      items: [
        { id: "regent", text: "A serif nameplate and a framed contact line. Formal without being stiff, which makes it a sound default for finance and accounting: the [accountant CV example](/cv-examples/accountant/) is set in it." },
        { id: "professional", text: "Serif headings separated by fine rules, and nothing else competing for attention. The most conventional layout in the set, used for the [nurse CV example](/cv-examples/nurse/)." },
        { id: "executive", text: "A full-width header band gives your name and headline real presence, with an optional photo space. Suits senior and client-facing roles where the first few lines carry the most weight." },
        { id: "classic", text: "A centred serif header in black and white. It prints cleanly on any office printer, and it is the layout in the [teacher CV example](/cv-examples/teacher/)." },
        { id: "signature", text: "An italic serif name above a calm sans-serif body. Choose it when you want one distinctive detail and a page that otherwise stays quiet." },
        { id: "ledger", text: "Section labels sit to the left of a fine vertical rule, so headings never interrupt the text. Good for long, detailed CVs that readers scan by section, as in the [administrator CV example](/cv-examples/administrator/)." },
        { id: "heritage", text: "A framed page with engraved-style headings. The most traditional design here, for applications where a classic presentation is expected." },
        { id: "elegant", text: "A refined serif with a monogram or an optional photo in the header. Suits roles where presentation is part of the job, such as hospitality management or client services." },
      ],
    },
    faqs: [
      { question: "What makes a CV template professional?", answer: "A conventional section order, restrained type, and little or no colour, so the reader's attention goes to your roles, dates, and results. Every template in this collection uses a single column, which keeps the order employers expect: profile, experience, education, then skills." },
      { question: "Which professional template is best for a senior role?", answer: "Executive and Regent give your name and headline the most presence, which helps when the reader is a hiring director or a recruiter presenting you to a client. Keep the profile to three or four lines and lead with your most recent senior responsibility." },
      { question: "Will these templates work with applicant tracking systems?", answer: "They are a good starting point: one column, standard headings, and real, selectable text in the PDF. Follow any instruction to upload a Word file instead; the Word download keeps the same content and order. The [ATS-friendly collection](/templates/category/ats-friendly/) covers the plainest options." },
      { question: "Should a professional CV have a photo?", answer: "Not for most UK, Irish, or US applications. Executive and Elegant have an optional photo space for countries and sectors where one is customary, and both still look complete without it." },
    ],
  },
  {
    slug: "modern", name: "Modern", title: "Free Modern CV Templates", seoTitle: "Free Modern CV Templates — Edit Online, Download PDF",
    description: "Explore free modern CV templates with clean typography, colour accents, and optional photos. Compare single and two-column layouts and download a PDF.",
    intro: "Modern can still be easy to read. These layouts use deliberate spacing, a clear hierarchy, and restrained colour to introduce your experience, with choices ranging from a soft single-column header to a structured two-column page.",
    templates: ["aurora", "summit", "modern", "horizon", "monogram", "compass", "atlas", "mosaic"],
    advice: [
      { heading: "Decide what belongs together", text: "A single column such as Aurora or Horizon keeps all sections in one sequence. Modern, Summit, and Atlas place supporting information alongside your experience. Two columns can make skills easy to find, but follow application instructions when an employer needs a plain format." },
      { heading: "Use colour with a purpose", text: "Choose one accent that makes headings easy to recognise without competing with the content. Folio’s presets work on white paper, and custom colours are adjusted for readable contrast. Preview the actual PDF rather than choosing from a thumbnail alone." },
      { heading: "Treat a photo as optional", text: "Several modern designs have space for a photo, but a good CV does not depend on one. Consider the employer’s instructions and local conventions. Photo layouts still work without an uploaded image, and your photograph is prepared on your device." },
    ],
    checklist: ["Choose one or two columns deliberately.", "Use a consistent accent and readable text size.", "Keep the profile focused on the opportunity.", "Confirm the layout still reads clearly across multiple pages."],
    picks: {
      heading: "Which modern template should you choose?",
      intro: "Five of these use one column and three use two. Start from how much supporting detail you have, then pick the header you like.",
      items: [
        { id: "aurora", text: "Layered colour arcs behind the header and an optional photo, over a single column. A good first pick if you want colour at the top and a plain reading order below." },
        { id: "summit", text: "A colour header with a tinted side column for supporting sections. Suits applicants with plenty of skills, languages, or certifications who want the main column kept for experience." },
        { id: "modern", text: "Two balanced columns and no photo space, so nothing distracts from the content. It is the layout in the [customer service CV example](/cv-examples/customer-service/)." },
        { id: "horizon", text: "A soft header and crisp dividing lines in one column, with room for an optional photo. One of the safer modern choices for online applications, and the layout in the [data analyst CV example](/cv-examples/data-analyst/)." },
        { id: "monogram", text: "An initials tile, or your photo if you add one, beside your name. A personal touch on a single column; see it in the [frontend developer CV example](/cv-examples/frontend-developer/)." },
        { id: "compass", text: "Small icons beside each section heading and an icon contact row. Helpful on a longer CV where readers jump between sections; keep the heading words themselves standard." },
        { id: "atlas", text: "A light panel on the right for supporting information, leaving the left side for your experience. Reads naturally for a person; for a strict online portal, upload the Word download or choose Horizon." },
        { id: "mosaic", text: "Tinted tiles pick out the essentials at a glance on a single column. Works well for a one-page CV that needs to look finished without extra content." },
      ],
    },
    faqs: [
      { question: "Are modern CV templates ATS-friendly?", answer: "The single-column ones are: Aurora, Horizon, Monogram, Compass, and Mosaic keep one reading order, which applicant tracking systems handle well. Two-column designs such as Modern, Summit, and Atlas look tidy to a person, but some systems read the columns out of order. If a portal accepts Word, upload the Word download, which puts every section in one column, or start from the [ATS-friendly collection](/templates/category/ats-friendly/)." },
      { question: "Is a modern CV suitable for UK jobs?", answer: "Yes, for most roles. UK employers look for clear evidence far more than a particular style, so a modern layout with one restrained accent colour is acceptable almost everywhere. For very formal sectors, such as law or senior finance, a layout from the [professional collection](/templates/category/professional/) is the more cautious choice." },
      { question: "Can I change the colours of a modern template?", answer: "Yes. Every template has ten preset accent colours, or you can enter your own, and custom colours are adjusted for readable contrast. Changing the colour, typeface, or spacing never changes your content, so you can compare a few versions before you download." },
      { question: "How long should a modern CV be?", answer: "The same as any other CV: usually two A4 pages for an experienced applicant and one for a first job. Layouts with a side column fit a little less text per page, so if you spill onto a third page, try a single-column design before cutting relevant content." },
    ],
  },
  {
    slug: "simple", name: "Simple", title: "Free Simple CV Templates", seoTitle: "Simple CV & Basic Resume Templates — Free PDF & Word",
    description: "Create a clean CV with free simple templates. Compare minimal layouts, clear headings, and compact spacing. Edit online and download without a watermark.",
    intro: "A simple CV leaves room for the work itself. This collection keeps decoration restrained, so names, roles, qualifications, and skills are easy to locate. Choose a plain structure or a quiet typographic detail that suits your information.",
    templates: ["linear", "clarity", "minimal", "compact", "tech", "outline", "swiss", "student"],
    example: simpleExample,
    advice: [
      { heading: "Simple layouts still have different reading orders", text: "Linear and Clarity use a conventional single column. Minimal places short section labels to the left, while Swiss uses a stronger grid. If your priority is a plain online application, start with Linear; if a person will read the PDF directly, compare the quieter visual alternatives too." },
      { heading: "Edit the content before shrinking the type", text: "Remove repeated statements and shorten older, less relevant roles before choosing compact spacing. A CV does not need every task you have ever done. Keep the examples that help the reader understand why you fit this particular opportunity." },
      { heading: "Use the preview to choose the density", text: "Balanced spacing is a useful starting point. Compact fits more information; Airy gives short documents more room. Longer CVs can continue onto additional pages, so you do not have to force a detailed career into unreadably small text." },
    ],
    checklist: ["Remove repeated or irrelevant information.", "Use a familiar heading for each section.", "Check that the body text remains comfortable to read.", "Leave enough space to distinguish one role from the next."],
  },
  {
    slug: "student", name: "Student & first job", title: "Free Student CV & High School Resume Templates", seoTitle: "High School Resume & Student CV Templates — Free",
    description: "Free high school resume and student CV templates, with a complete first-job example to edit. Lead with school, projects, and volunteering. No sign-up.",
    intro: "You can write a useful first CV or resume before your first paid role, whether you are in high school, college, or university. Start with your education and the things you have made, learned, organised, or supported. These templates give early-career applicants a clear structure without pretending to have a longer work history.",
    example: highSchoolExample,
    templates: ["student", "linear", "clarity", "academic", "compact", "aurora"],
    advice: [
      { heading: "Put your strongest evidence near the top", text: "If your education is most relevant, move it above work experience in the layout settings. Include the qualification, institution, dates, and selected modules or coursework that relate to the application. Leave out grades if they do not help or are not requested." },
      { heading: "Use projects and volunteering as evidence", text: "A group assignment, personal website, society event, or volunteering role can show what you can do. Explain your own contribution, the skills you used, and the outcome. Name a project accurately instead of presenting it as paid employment." },
      { heading: "Keep empty sections out of the way", text: "You do not need to fill every section. Folio leaves empty sections out of the PDF, and you can hide sections you do not need. A concise CV with accurate details is more useful than padding the document with unsupported claims." },
    ],
    checklist: ["Use an email address you check regularly.", "Include relevant education and projects.", "Explain your part in group or volunteer work.", "Hide sections you do not need."],
  },
  {
    slug: "with-photo", name: "With a photo", title: "Free CV Templates with a Photo", seoTitle: `CV Template With Photo — ${templates.filter(template => template.photo).length} Free Layouts to Download`,
    description: "Free CV templates with an optional profile photo. Crop your image privately in your browser, choose a layout, and download a PDF without a watermark.",
    intro: "If a photo is appropriate for your application, choose a template with a deliberate place for it. Every design here supports an optional circular portrait, prepared locally in your browser and included in your downloaded PDF.",
    templates: templates.filter(template => template.photo).map(template => template.id),
    advice: [
      { heading: "Check whether a photo belongs in the application", text: "Expectations differ between countries, employers, and industries. Read the vacancy instructions before adding one. You can use the editor without a photo, and removing an image does not remove your written details." },
      { heading: "Choose a layout that suits the image", text: "Aurora pairs a photo with a soft introduction. Portrait and Halo give it a centered position, while Sidebar and Atlas place it with supporting information. Compare the full-size examples before choosing how prominent the image should be." },
      { heading: "Review the crop at document size", text: "Use a clear image with your face near the centre and enough room around it for a circular crop. The editor accepts PNG, JPEG, or WebP and prepares the image on your device. Check the live PDF preview and remove or replace the photo if the crop cuts off an important detail." },
    ],
    checklist: ["Follow employer instructions and local conventions.", "Choose a clear image with room for a circular crop.", "Check the photo in the actual PDF preview.", "Keep the experience readable without relying on the image."],
    picks: {
      heading: "Where the photo sits in each template",
      intro: "The real difference between these layouts is how much attention the photo gets. Centred photos make it the first thing a reader sees; header and panel positions keep it beside your name.",
      items: [
        { id: "portrait", text: "A round photo at the centre of the header, with dotted leaders guiding the eye to dates. The photo is the focal point, which suits roles where appearance is part of the application." },
        { id: "halo", text: "A centred photo over a band of colour. Just as prominent as Portrait, with a brighter, more modern feel." },
        { id: "sidebar", text: "The photo sits at the top of a dark side panel, with your initials in its place if you leave it out. A strong choice when you have plenty of skills and languages to list beside your experience." },
        { id: "atlas", text: "A light panel on the right holds the photo and supporting details. Quieter than Sidebar, with the left side kept for your work history." },
        { id: "summit", text: "A colour header with the photo beside your name, above a tinted side column. Balanced, with nothing fighting for attention." },
        { id: "aurora", text: "Soft colour arcs frame a photo in the header of a single-column page. The gentlest way to include one." },
        { id: "horizon", text: "A small photo in a soft header, then one column divided by crisp lines. A modest option for countries where a photo is expected but not the point." },
        { id: "monogram", text: "Your photo, or an initials tile without one, beside your name. Looks complete either way, so you can make one version with a photo and one without." },
        { id: "compass", text: "A header photo with an icon contact row underneath. Practical when you need several contact details, such as a phone number, LinkedIn, and a portfolio." },
        { id: "executive", text: "An optional photo inside a full-width header band, on a formal one-column page. The most conservative layout here for senior roles." },
        { id: "elegant", text: "A refined serif header with a photo or a monogram. Suits hospitality, client services, and other roles where presentation matters." },
        { id: "duo", text: "A two-tone split header with the photo on one side and your name on the other. Distinctive without crowding the content below." },
        { id: "tide", text: "A wave-shaped header with an optional photo. The most expressive design in the set, best kept for creative fields." },
      ],
    },
    faqs: [
      { question: "Should I put a photo on my CV in the UK?", answer: "Usually not. UK employers rarely expect one, and many prefer CVs without photos so that shortlisting is based on experience. Add one only if the vacancy asks for it, or for work such as acting, presenting, or modelling where your appearance is part of the application. The [UK CV format guide](/tips/uk-cv-format/) lists what else to leave out." },
      { question: "Where is a CV photo expected?", answer: "Photos are still common in much of continental Europe, including Germany, and in many countries in the Middle East and Asia. See the [UAE CV format](/uae-cv-format/) and [Pakistani CV format](/cv-format-pakistan/) guides for those markets. For the UK, Ireland, the US, Canada, and Australia, leave it off unless asked." },
      { question: "What kind of photo works best on a CV?", answer: "A recent head-and-shoulders photo against a plain background, with your face near the centre and space around it for the circular crop. Dress as you would for the interview. Avoid holiday snaps, cropped group photos, and heavy filters." },
      { question: "Is my photo uploaded anywhere?", answer: "No. The editor crops and prepares the image in your browser, and it is kept only in your browser draft and in the PDF you download. Remove it at any time and the rest of your CV stays exactly as it was." },
      { question: "Can I use one of these templates without a photo?", answer: "Yes. Every layout here works without one. Sidebar, Monogram, and Elegant show your initials in its place, so the header still looks complete." },
    ],
  },
];

export function collectionPath(slug: string) { return `/templates/category/${slug}/`; }
