import { contentModified } from "./content-dates";
import type { Guide } from "./guide-types";
import { countryGuides } from "./guides-country";
import { applicationGuides } from "./guides-applications";
import { earlyCareerGuides } from "./guides-early-career";
import { freeToolGuides } from "./guides-free-tools";
import { writingExampleGuides } from "./guides-writing-examples";
import { careerBlogGuides } from "./guides-career-blogs";
import { countryBlogGuides } from "./guides-country-blogs";
import { scheduledGuides } from "./guides-scheduled";
import { isVisible } from "./scheduled-pages";
import { plainText } from "./rich-text";
export type { Guide, GuideSection } from "./guide-types";

const coreGuides: Guide[] = [
  {
    slug: "write-a-clear-profile", title: "How to write a CV personal statement", published: "2026-11-07",
    relatedSlugs: ["uk-cv-format", "teacher-cv-personal-statement", "describe-your-experience"],
    seoTitle: "CV Personal Statement: How to Write One + Examples",
    description: "How to write a CV personal statement: a three-sentence structure, five short examples for different situations, the right length, and mistakes to avoid.",
    category: "Profile & positioning",
    image: { kind: "example", id: "marketing-executive", alt: "Marketing executive CV example with a short personal statement under the name and contact details", caption: "A fictional marketing executive CV from our CV examples, in the Creative template." },
    tool: { href: "/resume-summary-builder/", label: "Try the summary builder", text: "Enter a few details and get three editable personal statement drafts built from your own words." },
    faqs: [
      { question: "How long should a CV personal statement be?", answer: "Three to five lines, or about 50 to 100 words. If it runs longer, it is probably repeating your experience section." },
      { question: "Is a personal statement the same as a CV profile?", answer: "Yes. On a UK CV the short paragraph under your name is called a personal statement, personal profile, or profile. It is a different thing from the 4,000-character UCAS personal statement for university, and from the supporting statement some application forms ask for." },
      { question: "Should I write my personal statement in the first person?", answer: "Most leave the pronoun out and start with the role or an action, such as “Customer support lead with five years…”. Avoid the third person, which can sound distant on a document you wrote yourself." },
      { question: "Do I need a personal statement on my CV?", answer: "It is expected on most UK CVs, and it helps most when your direction is not obvious from your job titles: a first job, a career change, or a return to work. If you cannot say anything specific in it, a missing statement is better than a generic one." },
      { question: "What is the American version called?", answer: "A resume summary or professional summary. The idea is the same, with US spelling and usually a little more emphasis on results. The [resume summary builder](/resume-summary-builder/) has templates and examples written for US resumes." },
    ],
    intro: "A CV personal statement is the short paragraph under your name that tells an employer who you are, what you bring, and what you are looking for. It is the first thing read and often the only thing read in full, so a few specific, honest sentences do more here than anywhere else on the page.",
    sections: [
      { id: "what-to-include", heading: "What a CV personal statement should include", paragraphs: [
        "Aim for three sentences. The first says what you are: your job, field, or stage, with a sense of how much experience sits behind it. The second gives your strongest evidence, such as a result, a responsibility, or a specialism. The third says what you are looking for, in terms that fit the job in front of you.",
        "You do not need to fit your whole career into this space. Choose the information that helps someone make sense of the rest of the CV: the type of work you do, the setting you have done it in, and the one fact you would most want an interviewer to ask about.",
      ], bullets: ["Who you are: role, field, or stage of study.", "What you bring: one or two strengths with evidence behind them.", "What you want: the kind of role, in the employer's own terms."] },
      { id: "be-specific", heading: "Replace broad claims with useful details", paragraphs: [
        "Phrases such as hardworking, passionate, and results-driven tell a reader very little on their own. Use that space for a concrete capability or a kind of work you can support with examples.",
        "If you mention a strength in your statement, make sure the experience or projects below give it some substance. Do not add a skill because it appears in a job description if you cannot discuss or demonstrate it.",
      ], example: "Before: Hardworking and passionate developer with excellent communication skills, seeking a challenging role.\n\nAfter: Frontend developer building responsive, accessible interfaces with React and TypeScript. Comfortable working with designers and engineers to turn a product idea into a reliable, maintainable web experience." },
      { id: "personal-statement-examples", heading: "Five personal statement examples for different situations", paragraphs: [
        "Each of these fictional examples follows the same three-part structure, adjusted for what the applicant has to offer. Use them for the shape, not the wording: the details that make a statement work are the ones only you can supply.",
        "For more, sorted by job and career stage, see the full set of [CV personal statement examples](/personal-statement-examples/).",
      ], subsections: [
        { heading: "Graduate", paragraphs: ["Geography graduate (2:1, University of Leeds) with a dissertation on urban flood risk using QGIS and open rainfall data. Spent a summer placement at a local council mapping drainage complaints for the highways team. Looking for a graduate GIS analyst role in environmental consultancy."] },
        { heading: "Career changer", paragraphs: ["Customer support lead moving into UX research. Five years of interviewing customers, documenting recurring problems, and sharing findings with product teams. Recently completed a usability testing course and a small research project for a local charity."] },
        { heading: "Experienced professional", paragraphs: ["Management accountant with eight years in manufacturing, the last three leading month-end reporting for a £40m business unit. Cut the close from nine working days to five by rebuilding the accruals process. Seeking a finance manager role in a mid-sized manufacturer."] },
        { heading: "Part-time job", paragraphs: ["Second-year nursing student available for evening and weekend shifts. Eighteen months of part-time experience on a busy supermarket checkout, trusted to cash up and train new starters. Looking for a part-time healthcare assistant or customer-facing role near Bristol."] },
        { heading: "No experience", paragraphs: ["Year 13 student studying Business, Maths, and IT, predicted grades ABB. Organised the school's charity week stall rota for 20 volunteers and kept the takings sheet. Looking for a business administration apprenticeship starting in September."] },
      ] },
      { id: "tailor-your-profile", heading: "Tailor your personal statement to each job", paragraphs: [
        "Read the job description before you finalise the statement. Identify the responsibilities you have relevant evidence for, then bring those strengths forward. Tailoring means choosing your most useful details, rather than copying the advert.",
        "A practical test: swap the employer's name for a competitor's. If the statement would still fit perfectly, it is too general. One phrase that reflects this employer's sector, customers, or tools is usually enough to make it read as written for them.",
      ] },
      { id: "profile-by-stage", heading: "Match the statement to where you are now", paragraphs: [
        "An experienced applicant can open with their field and the kind of work they are known for, then name one or two areas of depth. Mentioning years of experience is reasonable when the number is accurate and relevant to the role.",
        "If you are changing careers, connect the two sides. Name the transferable strengths you can evidence, such as planning schedules, explaining technical information, or working with customers, and mention any training or projects in the new field.",
        "Graduates and school leavers can lead with their course or the area they want to work in, followed by a relevant project, placement, or part-time role. A clear direction is more useful than a list of personal qualities.",
      ] },
      { id: "profile-mistakes", heading: "Avoid the most common problems", paragraphs: [
        "Writing about yourself in the third person can sound distant on a document you wrote yourself. Most statements leave out the pronoun entirely and start with the role or an action, which also keeps the sentences short.",
        "A statement that only describes the job you want gives the reader little to work with. A line such as \"seeking a challenging role in a dynamic company\" can usually be replaced with a sentence about the work you do best and the evidence for it.",
        "Length is the other common problem. If it runs past five lines, it is probably repeating the experience section. Keep the overview here and let the detail sit below.",
      ] },
      { id: "resume-summary", heading: "Writing a US resume summary instead?", paragraphs: [
        "American and Canadian resumes use a professional summary in the same position. The structure in this guide still applies, but the conventions differ slightly: US spelling, a stronger lead on measurable results, and no statement of what you are looking for unless you are a student or changing field.",
        "The [resume summary builder](/resume-summary-builder/) has 12 summary templates written for US resumes and turns your own details into three editable drafts.",
      ] },
      { id: "final-profile-check", heading: "Read it aloud before you keep it", paragraphs: [
        "Use language you would be comfortable saying in an interview. Remove repeated adjectives and sentences that could describe almost anyone. Keep the introduction clear enough to understand in one reading.",
      ], bullets: ["Does it explain your professional focus?", "Can you support every statement with a real example?", "Does it fit the role you are applying for?", "Have you removed information repeated word for word below?"] },
    ],
    takeaway: "A good personal statement sets up the evidence in the rest of your CV. Be specific, keep it brief, and use your own voice.",
  },
  {
    slug: "describe-your-experience", relatedSlugs: ["canadian-newcomer-resume"], title: "How to describe work experience on your CV", published: "2026-11-07",
    seoTitle: "How to Write Work Experience on a CV (With Examples)",
    description: "How to write work experience on a CV: relevant responsibilities, honest achievements, action-led bullet points, and consistent job details, with examples.",
    category: "Experience & achievements",
    image: { kind: "example", id: "project-manager", alt: "Project manager CV example where each role lists achievements as short, action-led bullet points with dates aligned to the right", caption: "A fictional project manager CV from our CV examples, in the Edge template." },
    tool: { href: "/resume-bullet-point-generator/", label: "Build an experience bullet point", text: "Combine an action, task, and optional result from your own experience, then edit and copy the line." },
    faqs: [
      { question: "How many bullet points should each job have?", answer: "Three to six for a recent, relevant role, and one or two for older ones. Give the space to the jobs that matter most for this application." },
      { question: "Should I write responsibilities or achievements?", answer: "Both, joined together. Say what you did, then add the scale or the result: “Processed around 80 refunds a week with an error rate under 1%” covers the duty and shows how well you did it." },
      { question: "What if I don't have numbers for my achievements?", answer: "Describe the outcome in words: a release that shipped, a process people still use, a complaint resolved. Only use figures you know are accurate." },
      { question: "How far back should work experience go?", answer: "Ten to fifteen years in detail is usually enough. Earlier roles can be a single line each, or grouped under “Earlier career”, unless they are directly relevant." },
    ],
    intro: "The experience section should help a reader understand the work you did and the contribution you made. A clear description is more useful than an impressive-sounding list of responsibilities.",
    sections: [
      { id: "organize-the-basics", heading: "Make each role easy to identify", paragraphs: [
        "Start with your most recent role and work backwards. Include the job title, organization, and dates. Use the same date format throughout the CV, and make it clear when a role is current.",
        "Give recent, relevant experience the most space. Older roles can be shorter when they add context without contributing much evidence for the opportunity. Keep titles accurate rather than changing them to sound more senior.",
      ] },
      { id: "write-useful-bullets", heading: "Write points that explain a contribution", paragraphs: [
        "Start each point with a direct action: built, organized, supported, designed, maintained, or improved. Explain the work, then add the context or outcome that makes it useful.",
        "Avoid putting several unrelated activities into one long sentence. A small set of focused bullets is easier to scan than a dense paragraph. Use the description field in Folio to write one point on each line.",
      ], example: "Built a responsive customer dashboard with reusable interface components. Worked with the support team to clarify common user questions and make account information easier to find." },
      { id: "use-evidence", heading: "Add outcomes you can stand behind", paragraphs: [
        "Numbers can help explain scale or progress, but only use figures you know are accurate. If a result was shared across a team, describe your own part in it.",
        "You can still write a specific achievement without a percentage. A completed release, a clearer workflow, a tool people used, or a difficult issue you resolved can all demonstrate useful work. Keep confidential business or customer details out of the document.",
      ] },
      { id: "how-much-per-role", heading: "Decide how much to write for each role", paragraphs: [
        "Three to six points is a practical range for a recent, relevant role. Earlier positions may need only one or two points, or a single line with the title, organization, and dates. The space should follow relevance, not the length of time you spent there.",
        "If one role covered very different responsibilities, group the points by theme or keep the strongest examples. A reader rarely needs every task you performed; they need enough to understand the level and type of work you did.",
      ] },
      { id: "gaps-and-freelance", heading: "Handle gaps, contracts, and freelance work plainly", paragraphs: [
        "A gap between roles does not need a long explanation on the CV. If it helps, add a brief, honest line such as career break, caring responsibilities, travel, or study, and include anything relevant you did during that time.",
        "Short contracts and freelance work can be grouped under one heading with the overall dates, followed by a few points about notable projects. Only name clients you have permission to mention, and describe the work itself when you cannot.",
      ], example: "Freelance web developer, 2022–2024. Built and maintained websites for small local businesses, including booking pages, menu and content updates, and basic search optimization." },
      { id: "keep-experience-relevant", heading: "Connect the experience to the role", paragraphs: [
        "Read your points against the job description. Bring the most relevant examples nearer the top, and remove statements that repeat the same idea. The aim is to make your evidence easy to find.",
      ], bullets: ["Check that dates and organization names are correct.", "Use present tense for ongoing responsibilities and past tense for completed work.", "Explain unfamiliar internal terms in ordinary language.", "Keep every claim consistent with what you can discuss in an interview."] },
    ],
    takeaway: "Describe what you did, why it mattered, and what you contributed. Accuracy and context make experience convincing.",
  },
  {
    slug: "your-first-cv", title: "Build your first CV, even without work experience", published: "2026-11-07",
    seoTitle: "How to Write a CV With No Experience (Examples)",
    description: "Write your first CV with no experience using education, projects, skills, volunteering, and part-time work. Practical guidance and examples for students.",
    category: "Students & first applications",
    image: { kind: "example", id: "student", alt: "Student CV example with education first, followed by projects, a part-time job, and volunteering", caption: "A fictional student CV from our CV examples, in the Student template." },
    tool: { href: "/cv-maker-for-students/", label: "Open the student CV maker", text: "Start with an education-first layout made for students, school leavers, and graduates." },
    faqs: [
      { question: "What do I put on a CV if I have no experience?", answer: "Lead with education, then add projects, volunteering, part-time or casual work, and activities such as clubs or societies. Each one can show skills an employer wants, such as reliability, teamwork, or organisation." },
      { question: "Should a student CV be one page?", answer: "One page is usually enough for a student or school leaver. Two pages is fine once you have several relevant projects or roles, but never stretch the content to fill space." },
      { question: "Is a resume objective useful with no experience?", answer: "Yes. A short objective that names the role you want and what you bring can help when you have little work history. Try the [resume objective generator](/resume-objective-generator/) for a first draft." },
    ],
    intro: "A first CV is not an empty version of an experienced person's document. It is a clear account of what you know, what you have tried, and the experience you can bring to a first opportunity.",
    sections: [
      { id: "sections-to-include", heading: "Know which sections a first CV needs", paragraphs: [
        "A first CV usually needs contact details, a short profile, education, and skills. Projects, volunteering, part-time work, achievements, and languages can follow when you have something relevant to add. Leave out any section you would only fill with placeholder text.",
        "You do not need to include your date of birth, marital status, or full home address. A town or city is usually enough for your location. Expectations differ between countries, so check the application guidance if you are unsure what an employer wants.",
      ], bullets: ["Contact details: name, email, phone number, and town or city", "Profile: two or three sentences about your direction", "Education: qualification, institution, dates, and relevant results", "Skills, projects, and experience you can talk about in an interview"] },
      { id: "start-with-education", heading: "Start with your strongest relevant evidence", paragraphs: [
        "Education may be your most useful starting point. Include the qualification, institution, and dates. If you are still studying, make that clear rather than presenting an unfinished course as a completed qualification.",
        "Relevant coursework or a substantial academic project can help explain what you learned. Choose details that relate to the role. There is no need to list every module or every school subject.",
      ] },
      { id: "include-projects", heading: "Give projects and volunteering real space", paragraphs: [
        "A project can demonstrate how you approach a problem and what you can produce. Explain the purpose, your own contribution, and the tools or methods you used. A small, finished project can be easier to discuss than an ambitious idea that never became something usable.",
        "Volunteering, society roles, caring responsibilities, and part-time work may also demonstrate useful skills. Describe the experience respectfully and focus on the activities that matter for your application.",
      ], example: "Created a searchable directory for a local volunteer group. Organized the information, built a responsive interface, and tested keyboard navigation with a small group of users." },
      { id: "choose-honest-skills", heading: "List skills you can explain or demonstrate", paragraphs: [
        "Choose a short set of relevant skills. A reader should be able to connect them with your studies, projects, or other experience. Avoid long lists of tools you have only briefly encountered.",
        "Do not invent employment, client work, qualifications, or certifications to make the document look fuller. If a course is in progress, label it that way. A clear first CV gives you a truthful starting point for a conversation.",
      ] },
      { id: "first-profile", heading: "Write a short profile without a job history", paragraphs: [
        "Your profile can focus on what you are studying, what you want to do next, and one piece of evidence that shows your interest. It is fine to say clearly that you are looking for a first role, a placement, or an apprenticeship.",
        "Avoid filling the space with qualities every applicant claims. One concrete detail, such as a project you finished or a responsibility you held, tells the reader more than several adjectives.",
      ], example: "Business studies student looking for a part-time retail or customer service role. Experienced in handling payments and helping visitors through weekend volunteering at a community café, and comfortable working as part of a busy team." },
      { id: "arrange-your-first-cv", heading: "Make the order work for your story", paragraphs: [
        "Try placing education and projects before work experience when they are more relevant. The Student template gives you clear section bands, and you can reorder the sections in the editor. Hide sections that do not add anything useful. The [free resume builder for no experience](/cv-with-no-experience/) starts with education and projects near the top, even if you are not a student.",
      ], bullets: ["Use an email address you check regularly.", "Add a short profile focused on the opportunity.", "Include portfolio or project links only when they work.", "Download the PDF and read every page before applying."] },
    ],
    takeaway: "You do not need to make your experience sound bigger. Show the real things you have learned, done, and contributed.",
  },
  {
    slug: "choose-your-template", title: "How to choose a CV template that fits the role", published: "2026-11-07",
    seoTitle: "How to Choose a CV Template That Fits the Role",
    description: "Compare traditional, modern, minimal, creative, and student CV layouts. Choose a template that makes your experience clear and easy to follow.",
    category: "Templates & presentation",
    image: { kind: "template", id: "summit", alt: "Summit CV template with a full-width colour header above a tinted side column for contact details, education, and skills", caption: "Summit template, fictional sample content. One of 40 free layouts in the editor." },
    tool: { href: "/templates/", label: "Compare all templates", text: "Preview every free template at full size and switch between them without retyping." },
    faqs: [
      { question: "Does the CV template really matter?", answer: "It matters less than the content, but it decides what a reader sees first and how easily they find dates, employers, and skills. A template that hides your strongest section costs you attention." },
      { question: "Should I use a one-column or two-column CV?", answer: "One column is the safer choice for online application systems and for long work histories. Two columns suit CVs with many short items, such as skills, tools, and languages, that would otherwise leave white space." },
      { question: "Can I change template after writing my CV?", answer: "Yes. In Folio your details are stored separately from the design, so switching keeps every entry. Compare two or three as PDFs before you decide." },
      { question: "Is a colourful CV unprofessional?", answer: "Not by itself. One restrained accent colour is fine in most fields. Check that the page still reads well printed in black and white, because many are." },
    ],
    intro: "A good CV template supports the information on the page. Start with readability and the application requirements, then choose a visual style you feel comfortable sending.",
    sections: [
      { id: "start-with-the-role", heading: "Read the application instructions first", paragraphs: [
        "Some employers specify a file type, length, or format. Follow those instructions before choosing a design. If a portal requests a plain document or a particular template, use the requested format.",
        "Folio exports selectable-text PDFs. If you need DOCX output for a specific application, keep an editable original in your word processor. Importing DOCX into Folio does not change the PDF format of the download.",
      ] },
      { id: "compare-the-layouts", heading: "Compare a few clearly different layouts", paragraphs: [
        "Classic uses serif typography, a centered name, thin rules, and italic roles. Professional pairs a formal serif body with left-aligned section headings and restrained navy accents. Both keep a familiar single-column reading order.",
        "Modern puts experience and projects beside supporting information. Minimal uses quiet labels in a left rail. Creative adds numbered editorial headings and warm accents, while Student uses clear academic section bands.",
      ] },
      { id: "how-it-will-be-read", heading: "Consider how the CV will be read", paragraphs: [
        "Many applications pass through an online portal or applicant tracking system before a person reads them. A single-column layout with standard headings gives the clearest reading order. Two-column designs are easy for people to scan, but some systems may read the columns in an unexpected order.",
        "If you are uploading to a portal, a plain layout such as Clarity or Linear is a cautious choice. If you are emailing a CV directly to a person or bringing it to an interview, a more designed template can work well. No template can guarantee how a particular system will handle the file.",
      ] },
      { id: "photo-or-not", heading: "Decide whether to include a photo", paragraphs: [
        "Expectations about photos vary by country and industry. CVs in the UK, Ireland, the United States, and Canada usually leave the photo out, partly to reduce the risk of bias in hiring. In parts of continental Europe, the Middle East, and Asia, a professional photo is more common: see the [UAE CV format](/uae-cv-format/) for a Gulf example.",
        "If you are unsure, follow the job advert, the employer's guidance, or what is usual where the job is based. In Folio's photo templates the photo is optional, so you can preview the layout both ways before deciding.",
      ] },
      { id: "preview-real-content", heading: "Use your actual information to decide", paragraphs: [
        "A sample preview gives you a sense of the style. Your own experience determines how the finished document reads. Put your information into the editor, switch between a few templates, and review the page breaks.",
        "Check long job titles, contact details, and any detailed project descriptions. Choose the design that helps a reader find the important information without unnecessary effort. Your details stay in place when you switch templates.",
      ] },
      { id: "keep-design-consistent", heading: "Let the layout do its job", paragraphs: [
        "Consistency matters more than decoration. Use a stable date format, clear section order, and concise descriptions. A more expressive template still needs accurate, relevant information.",
      ], bullets: ["Keep the name and contact details easy to find.", "Check every preview page.", "Hide empty or unhelpful sections.", "Follow the employer's file-format instructions."] },
    ],
    takeaway: "Choose the template that makes your information easiest to follow. A clear document is more useful than a crowded one.",
  },
  {
    slug: "keep-it-focused", title: "How long should a CV be? Make every line count", published: "2026-11-07",
    seoTitle: "How Long Should a CV or Resume Be? Keep It Relevant",
    description: "How long a CV should be in the UK and a resume in the US: decide what belongs, choose a useful length, cut repetition, and give relevant experience room.",
    category: "Structure & clarity",
    image: { kind: "template", id: "compact", alt: "Compact CV template: a dense single-column layout that puts the job title and employer on one line to fit more on a page", caption: "Compact template, fictional sample content." },
    tool: { href: "/editor/", label: "See your page count live", text: "The editor’s live preview shows every page as it will download, so you can trim with confidence." },
    faqs: [
      { question: "How long should a CV be?", answer: "Two A4 pages for most experienced UK applicants and one page for a first job or a US resume. Academic and medical CVs are the main exceptions." },
      { question: "What should I cut first from a long CV?", answer: "Detail under old or unrelated jobs, duplicated skills, and anything the employer can assume, such as “References available on request”. Keep the facts that support this particular application." },
      { question: "Is it bad to have white space on a CV?", answer: "No. Margins and space between sections make a page easier to scan. Half an empty page is different: either fill it with relevant evidence or move to a one-page layout." },
      { question: "Can I shrink the font to fit everything in?", answer: "Avoid going below about 10pt for body text. If the content still does not fit, cut or tighten it; a dense page is harder to read than a slightly shorter one." },
    ],
    intro: "A useful CV gives the right information enough room. Editing is less about reaching a magic page count and more about helping the reader understand your fit for the opportunity.",
    sections: [
      { id: "choose-a-useful-length", heading: "Use the space your experience needs", paragraphs: [
        "A short CV may be a sensible starting point for an early-career application. More experienced applicants may need additional pages to present substantial relevant work. Academic and specialist applications may have different expectations.",
        "Check the employer's instructions. Do not shrink the type or remove necessary context simply to force everything onto a single page. Folio lets your content flow across as many A4 pages as it needs.",
      ] },
      { id: "usual-lengths", heading: "Know the usual lengths", paragraphs: [
        "In the UK and much of Europe, two A4 pages is a common length for an experienced applicant, while one page often suits students, recent graduates, and people with a few years of experience. In the United States, a one-page résumé is common for early-career roles.",
        "Academic, medical, and research CVs are often much longer because they list publications, teaching, grants, and presentations. Senior applicants with long, relevant careers can justify more space too. Treat these as starting points rather than rules.",
      ] },
      { id: "prioritize-relevance", heading: "Give relevant information priority", paragraphs: [
        "Identify the responsibilities and skills that matter for the role. Make your strongest evidence easy to find in the profile, recent experience, projects, and skills sections.",
        "Older or less relevant roles can take fewer lines. You can keep an accurate record of your career without giving every position the same amount of space. A tailored version may be shorter than your full working draft.",
      ] },
      { id: "remove-repetition", heading: "Cut repeated ideas before useful evidence", paragraphs: [
        "Look for several points describing the same strength. Keep the clearest example, then use the space for another useful detail. Remove introductory phrases that do not change the meaning.",
        "Use direct sentences and ordinary words. Replace a long explanation of a routine task with a short description of the work and its context. Keep technical terms when they help the reader understand relevant experience.",
      ], example: "Instead of a long list of repeated collaboration statements, describe one specific piece of work you completed with another team and explain your own contribution." },
      { id: "what-to-cut-first", heading: "Know what to cut first", paragraphs: [
        "When a CV feels too long, start with the details that add the least evidence: duties anyone in the role would have, very old positions, school grades once you have a degree, and generic skills such as word processing or teamwork listed without any context.",
        "You can also remove the line \"References available on request\" ([how CV references work](/tips/cv-references/)) and personal details the employer does not need. If the content is right but the page still feels crowded, try a denser layout such as Compact before reducing the text size.",
      ] },
      { id: "review-the-page", heading: "Review the document as a reader", paragraphs: [
        "Step back from the form and read the PDF preview. Notice where your attention goes first, whether headings are clear, and whether any paragraph feels much denser than the rest.",
      ], bullets: ["Keep formatting and dates consistent.", "Remove sections that do not help the application.", "Give recent, relevant work more space.", "Check the final downloaded PDF, not only the editing form."] },
    ],
    takeaway: "Keep the length that serves your application. Remove repetition and leave room for clear, relevant evidence.",
  },
  {
    slug: "before-you-send", relatedSlugs: ["common-cv-mistakes"], title: "CV checklist: one last look before you send", published: "2026-11-07",
    seoTitle: "CV Checklist — What to Check Before Applying",
    description: "Use this final CV checklist before you apply: contact details, dates, spelling, links, page breaks, and the PDF or Word file you send to an employer.",
    category: "Final checks & applications",
    image: { kind: "example", id: "nurse", alt: "Nurse CV example with registration details in the profile and certifications listed with their dates", caption: "A fictional nurse CV from our CV examples, in the Professional template." },
    tool: { href: "/resume-keyword-checker/", label: "Compare your CV with the advert", text: "Before you send, check which terms from the job description your CV already covers." },
    faqs: [
      { question: "What should I check before sending a CV?", answer: "Contact details, dates, spelling of employer and tool names, consistent formatting, working links, and that the file opens correctly on another device. Then read it once against the job advert." },
      { question: "What should I name my CV file?", answer: "Your name and the document type, for example “Priya-Shah-CV.pdf”. Avoid “CV-final-v3” and anything that names a different employer." },
      { question: "Should I send my CV as a PDF or Word document?", answer: "Send what the employer asks for. If they do not say, a PDF keeps the layout the same on every device." },
      { question: "How do I proofread my own CV?", answer: "Leave it for a few hours, then read it aloud or from the bottom up, one line at a time. Ask someone else to read it too; they will notice what you have stopped seeing." },
    ],
    intro: "A short, deliberate review helps you catch the details that are easy to miss while writing. Give the finished document a fresh read before you attach it to an application.",
    sections: [
      { id: "check-your-details", heading: "Make sure someone can reach you", paragraphs: [
        "Read your name, email address, phone number, and location carefully. Use an email address you check regularly. If you include a portfolio, professional profile, or project link, open it and confirm that it leads to the page you intended.",
        "Check whether a shared link requires permission or a sign-in that the recipient might not have. A clear, accessible public portfolio is more useful than a link the reader cannot open.",
      ] },
      { id: "check-the-facts", heading: "Review dates, titles, and claims", paragraphs: [
        "Compare job titles, organization names, dates, and qualifications with your records. Make sure ongoing work and completed work are described accurately. Check that the profile is consistent with the evidence below it.",
        "If you imported a PDF or DOCX, compare every field with the extracted text. Unusual headings, tables, and multi-column layouts can require corrections. Missing information is left blank rather than guessed.",
      ] },
      { id: "check-the-pdf", heading: "Open the actual file you plan to send", paragraphs: [
        "Look through every preview page, then download the PDF and open that file. Check that the text is readable, the sections appear in the right order, and nothing important has been left out.",
        "If the employer requests a particular format or filename, follow those instructions. Otherwise, a clear filename containing your name and CV makes the document easy to identify. Folio does not add a watermark to the export.",
      ] },
      { id: "tailor-this-application", heading: "Tailor the CV to this application", paragraphs: [
        "Read the job advert again and compare it with your CV. Check that the profile reflects the type of role, that your most relevant experience appears near the top, and that the skills section uses the advert's terms where they accurately describe you.",
        "Keep a general version of your CV as a starting point and save tailored copies with clear names. If an employer invites you to an interview, you can then see exactly which version they read.",
      ] },
      { id: "send-it-properly", heading: "Send it the way the employer asks", paragraphs: [
        "If you are applying by email, write a short message that names the role, says where you saw it, and mentions that your CV is attached. Use a clear subject line, attach the file, and check that the attachment opens before you send.",
        "If the employer asks for a cover letter, portfolio, or answers to specific questions, include them. A complete application is easier to review than a strong CV with missing pieces.",
      ], example: "Subject: Application for Junior Designer – Alex Morgan. Please find my CV attached for the Junior Designer role advertised on your website. I would welcome the chance to discuss how my studio projects relate to the position." },
      { id: "save-your-version", heading: "Keep a copy of the version you send", paragraphs: [
        "Save a separate PDF for the application so you know what the employer received. If you want to edit later, save a browser draft or download a portable draft before closing the tab.",
      ], bullets: ["Read the document aloud for awkward wording.", "Check spelling, punctuation, and consistent dates.", "Confirm all included links work.", "Review every PDF page and the application instructions."] },
    ],
    takeaway: "Check the details, open the downloaded file, and keep the version you send. A careful final review is part of a professional application.",
  },
  {
    slug: "free-ai-resume-checker", title: "Check your CV against a job with AI, honestly",
    seoTitle: "What an AI Resume Checker Can and Can't Tell You",
    description: "Use a free AI resume checker honestly: what AI can verify in your CV, what it gets wrong, and how to apply its suggestions without inventing anything.",
    category: "Final checks & applications",
    published: "2026-11-11",
    tool: { href: "/ai-cv-job-match/", label: "Try the AI CV job match", text: "Paste a job advert and your CV, and get a free report: requirements you demonstrate with evidence, gaps, and honest suggested fixes." },
    quickAnswer: "An AI checker is useful for one specific job: reading a job advert and your CV together and showing where your evidence is strong, thin, or missing. Use it after you have written a truthful CV, treat every suggestion as a question rather than an instruction, and never add a claim the AI proposed that is not true for you. Folio's [AI CV job match](/ai-cv-job-match/) is free and built around those rules.",
    faqs: [
      { question: "Is an AI resume checker free to use?", answer: "Folio's [AI CV job match](/ai-cv-job-match/) is free, with no account and no payment. Because each check makes a real AI request, it is rate-limited to a few checks per day; the [keyword checker](/resume-keyword-checker/) is instant and unlimited in between." },
      { question: "Will the AI invent experience for me?", answer: "It is instructed not to: matches must quote evidence from your CV, and advice about gaps tells you to add a detail only if it is true for you. AI can still make mistakes, so compare every point with what you actually did before changing your CV." },
      { question: "Can employers tell if AI helped with my CV?", answer: "Employers care whether the CV is accurate and whether you can discuss it in an interview, and some use AI in their own screening. Using AI to check coverage or tighten wording is normal; submitting AI-invented experience is the problem, because it falls apart the moment someone asks about it." },
    ],
    intro: "AI tools now read CVs quickly and cheaply, and that cuts both ways: used carelessly they pad applications with claims you cannot back up, but used carefully they are a sharp second reader that spots exactly where your evidence is thin. This guide shows how to run an honest AI check on your CV against a real job advert, and what to do with the result.",
    sections: [
      { id: "what-ai-can-check", heading: "What an AI check can and cannot tell you", paragraphs: [
        "A good AI checker compares meaning, not just words. Where the [resume keyword checker](/resume-keyword-checker/) can tell you that “stakeholder reporting” appears in the advert but not in your CV, an AI reader can also notice that your line about “presenting weekly figures to store managers” is evidence for it. That gap between what you did and the words an advert uses is where strong applications are lost, and it is exactly what AI reads well.",
        "What no AI tool can tell you is whether you will pass a specific employer's screening. Companies configure their systems differently, recruiters weigh things the text never shows, and any site that sells a pass or fail “ATS score” is guessing. Treat an AI check as a reading of your evidence, never as a prediction of the outcome.",
      ] },
      { id: "run-an-honest-check", heading: "Run the check on a truthful CV", paragraphs: [
        "Write the CV first, in your own words, and make it true. An AI check sharpens a real document; it cannot repair an empty one, and asking AI to write your experience from nothing produces confident text you cannot defend in an interview.",
        "Then give the checker both texts in full: the whole job advert, including the responsibilities, and your complete CV text. In [Folio's AI job match](/ai-cv-job-match/) you can use the CV open in the editor, read a PDF or DOCX on your device, or paste the text — and you can remove your name and contact details first, because the report does not need them.",
      ] },
      { id: "read-the-report", heading: "Read the report in the right order", paragraphs: [
        "Start with the gaps, not the matches. A missing requirement that is genuinely true for you is the cheapest improvement available: the evidence exists, it just never made it onto the page. Find the role or project where it happened and add one specific line there.",
        "Then read the matches and check the evidence against your memory. If the AI matched a requirement using a line you barely remember, that line needs attention before an interviewer finds it. A match you cannot talk about for two minutes is not a match.",
      ], example: "Gap: “The advert asks for CRM experience.” If you logged every customer case in HubSpot, name the system in that role's bullet points. If you have never used a CRM, leave the CV alone and prepare an honest answer about how quickly you learn new systems instead." },
      { id: "apply-suggestions-safely", heading: "Apply suggestions without losing the truth", paragraphs: [
        "Hold every suggested wording change to one test: could you say this sentence to the hiring manager with a straight face? Rewording “helped customers by email” as “resolved written customer enquiries” passes, because it is the same fact. Accepting a suggestion that quietly upgrades “helped with reports” to “led reporting” does not.",
        "Make the edits yourself in the [editor](/editor/), rather than pasting a whole AI rewrite over your CV. Line-by-line edits keep your judgement in the loop, and the live preview shows how each change reads in the finished document. Our guide to [tailoring your CV to a job description](/tips/tailor-resume-to-job-description/) covers where each kind of evidence belongs.",
      ] },
      { id: "where-ai-goes-wrong", heading: "Know the failure modes", paragraphs: [
        "AI misreads. It can treat a course as work experience, miss evidence written in unusual words, or state a requirement the advert never made. It also flatters: models are trained to be agreeable, and an over-positive reading of your CV is more dangerous than a harsh one, because it stops you fixing real gaps.",
        "Check the mundane things yourself: dates, spelling, consistent formatting, and the employer's instructions. An AI report says nothing about whether the PDF you attach is the right version. The [pre-send checklist](/tips/before-you-send/) covers that final pass, and [formatting for application systems](/tips/ats-friendly-cv/) covers the layout side.",
      ] },
      { id: "keep-your-voice", heading: "Keep your own voice", paragraphs: [
        "Recruiters read hundreds of applications, and identical AI phrasing is becoming easy to spot — not because AI words are forbidden, but because they are interchangeable. The details only you can supply, such as the real project, the actual number, the specific system, are what make a CV sound like a person.",
        "A practical rhythm: write it yourself, run one AI check, fix the true gaps, tighten the wording you can stand behind, and stop. Two focused passes beat ten rounds of polishing, and the time saved belongs in preparing for the conversation your better CV is about to earn.",
      ] },
    ],
    takeaway: "Use AI to find thin evidence, not to manufacture it. Every line it touches still has to survive an interview, so the final judgement stays yours.",
  },
];
/** Every word a reader sees in the guide body, without link markup. */
export function guideText(guide: Guide): string {
  return plainText([guide.intro, guide.quickAnswer || "", ...guide.sections.flatMap(section => [section.heading, ...section.paragraphs, ...(section.bullets || []), section.example || "", ...(section.subsections || []).flatMap(sub => [sub.heading, ...sub.paragraphs, ...(sub.bullets || [])]), ...(section.table ? [section.table.caption, ...section.table.head, ...section.table.rows.flat()] : [])]), guide.checklist?.heading || "", ...(guide.checklist?.items || []), ...(guide.faqs || []).flatMap(faq => [faq.question, faq.answer]), guide.takeaway].join(" "));
}
const guides = [...coreGuides, ...earlyCareerGuides, ...applicationGuides, ...countryGuides, ...freeToolGuides, ...writingExampleGuides, ...careerBlogGuides, ...countryBlogGuides, ...scheduledGuides];
/** Every guide, including scheduled posts that are not live yet. Use `tips` for anything a visitor sees. */
export const allTips = guides.map(guide => {
  const words = guideText(guide).split(/\s+/).filter(Boolean).length;
  return { ...guide, updated: contentModified(`/tips/${guide.slug}/`), words, readTime: Math.max(2, Math.ceil(words / 200)) };
});
/** The guides this build publishes: live ones, plus scheduled posts in a preview build (see scheduled-pages.ts). */
export const tips = allTips.filter(tip => isVisible(`/tips/${tip.slug}/`));
export type Tip = typeof tips[number];
const published = (slugs: readonly string[]) => slugs.filter(slug => tips.some(tip => tip.slug === slug));

/** How the guide index is organised. Every guide appears in exactly one group. */
export const guideGroups = [
  { id: "free-tools", heading: "Free CV tools and downloads", text: "No-signup CVs, free PDF downloads, AI options, and keyword matching.", slugs: published(freeToolGuides.map(guide => guide.slug)) },
  { id: "writing", heading: "Writing your CV", text: "Profiles, summaries, bullet points, projects, skills, and layout.", slugs: published(["write-a-clear-profile", "describe-your-experience", "projects-on-a-cv", "keep-it-focused", "choose-your-template", ...writingExampleGuides.map(guide => guide.slug), "how-to-write-a-cv", "how-to-write-a-resume", "cv-structure", "skills-based-cv", "cv-summary-examples", "personal-statement-word-count", "it-skills-on-a-cv", "hobbies-and-interests-on-a-cv"]) },
  { id: "first-jobs", heading: "Students and first jobs", text: "School, university, graduation, part-time work, and internships.", slugs: published(["your-first-cv", "part-time-job-cv", "internship-cv", "high-school-student-resume", "fresh-graduate-cv-checklist", "resume-with-no-experience"]) },
  { id: "professions", heading: "Writing for your profession", text: "Focused guidance for software, teaching, customer service, and data analysis.", slugs: published(["software-engineer-resume-projects", "teacher-cv-personal-statement", "customer-service-resume-skills", "data-analyst-resume-projects"]) },
  { id: "applying", heading: "Cover letters, ATS, and sending", text: "Everything between a finished CV and a sent application.", slugs: published(["how-to-write-a-cover-letter", "ats-friendly-cv", "free-ai-resume-checker", "common-cv-mistakes", "before-you-send", "cv-references"]) },
  { id: "countries", heading: "CVs and resumes by country", text: "Local formats and first applications in the UK, US, Canada, and Australia.", slugs: published(["resume-vs-cv", "uk-cv-format", "us-resume-format", "canadian-resume-format", "australian-resume-format", ...countryBlogGuides.map(guide => guide.slug)]) },
];

/** Editorial next steps first, then other guides in the same group. */
export function relatedGuides(slug: string, count = 3): Tip[] {
  const current = tips.find(tip => tip.slug === slug);
  const curated = (current?.relatedSlugs || []).flatMap(related => tips.filter(tip => tip.slug === related && related !== slug));
  const group = guideGroups.find(item => item.slugs.includes(slug));
  const same = tips.filter(tip => tip.slug !== slug && !curated.includes(tip) && group?.slugs.includes(tip.slug));
  return [...curated, ...same, ...tips.filter(tip => tip.slug !== slug && !curated.includes(tip) && !same.includes(tip))].slice(0, count);
}
