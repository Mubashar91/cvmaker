import type { Guide } from "./guide-types";
import { scheduled } from "./scheduled-pages";

/** Title, description, and publish date for a scheduled post come from scheduled-pages.ts, the one place dates are set. */
export function scheduledGuideMeta(slug: string) {
  const page = scheduled(`/tips/${slug}/`);
  return { slug, seoTitle: page.title, description: page.description, published: page.publishAt };
}

// UK posts that go live on a date (see scheduled-pages.ts). Links to other scheduled posts are
// written as normal content links; RichText shows them as plain text until the target is live.
export const scheduledUkGuides: Guide[] = [
  {
    ...scheduledGuideMeta("how-to-write-a-cv"), title: "How to write a CV", category: "Writing your CV",
    relatedSlugs: ["uk-cv-format", "cv-structure", "write-a-clear-profile"],
    image: { kind: "example", id: "administrator", alt: "Administrator CV example with a personal statement, work experience in reverse date order, education, and skills", caption: "A fictional administrator CV from our CV examples." },
    tool: { href: "/editor/", label: "Write your CV in the free builder", text: "Follow the steps in this guide section by section in the free CV builder, then download a PDF. No sign-up or watermark." },
    intro: "Learning how to write a CV comes down to six decisions made in order: what the job needs, what evidence you have, which sections to use, how to word each one, how to lay it out, and what to check before it goes. This guide walks through each step for UK applications, with a full worked example and a link to a deeper guide wherever a section deserves one.",
    quickAnswer: "Read the advert, list your evidence, then write the sections in this order: contact details, personal statement, work experience, education, skills. Keep it to two A4 pages, put the newest things first, and rewrite the statement and the top bullet points for each job you apply to.",
    sections: [
      { id: "before-you-write", heading: "Step 1: read the advert and gather your evidence", paragraphs: [
        "A CV is an answer to a question, and the advert is the question. Before writing anything, mark the five or six requirements the employer repeats or lists first. Those are what a shortlister will be ticking off, usually in under a minute.",
        "Then gather your raw material in a separate document: every job with dates, every qualification with grades, tools you have used, and anything you organised, fixed, built, or improved. Do not edit yet. It is far easier to choose from a long list than to remember a detail at the moment you need it.",
      ], bullets: ["Job titles, employers, and month-and-year dates.", "Qualifications, institutions, and results.", "Numbers you can stand behind: team sizes, volumes, budgets, deadlines.", "Training, licences, and certificates, with dates."] },
      { id: "choose-structure", heading: "Step 2: choose the structure", paragraphs: [
        "Most UK CVs are reverse chronological: the most recent job first, working backwards. It is what recruiters expect and what application systems read most reliably. The standard order is contact details, personal statement, work experience, education, and skills, with optional sections after that.",
        "The order changes when your strongest evidence is somewhere else. Students and graduates move education above experience. Career changers sometimes lead with a skills section. The [CV structure guide](/tips/cv-structure/) shows each variant, the [skills-based CV guide](/tips/skills-based-cv/) explains when that layout is worth the risk, and the [UK CV format guide](/tips/uk-cv-format/) covers British conventions such as length and what to leave out.",
      ] },
      { id: "contact-and-statement", heading: "Step 3: write the header and personal statement", paragraphs: [
        "The header is your name, phone number, email address, and town or city. Add a LinkedIn or portfolio link if it is up to date. Leave out your date of birth, a photo, marital status, and your full address.",
        "The personal statement is three to five lines under the header: what you are, your strongest evidence, and what you are looking for. Write a rough version now and rewrite it at the end, when you know what the rest of the page proves. See [how to write a CV personal statement](/tips/write-a-clear-profile/), the [CV summary examples](/tips/cv-summary-examples/), [18 personal statement examples by job](/personal-statement-examples/), and the [personal statement word count guide](/tips/personal-statement-word-count/) for length.",
      ] },
      { id: "experience-and-education", heading: "Step 4: write work experience and education", paragraphs: [
        "For each job give the title, employer, location, and dates, then three to six bullet points for recent roles and one or two for older ones. Start each point with a verb and finish with the scale or the result: “Processed around 120 supplier invoices a month in Xero” says more than “Responsible for invoices”. The guide to [describing work experience](/tips/describe-your-experience/) has more patterns.",
        "Education lists your highest or most recent qualification first, with the institution, dates, and result. Once you have a few years of work behind you, GCSEs can shrink to one line. If you have little or no paid work, [your first CV](/tips/your-first-cv/), the [part-time job CV guide](/tips/part-time-job-cv/), and the [UK student CV checklist](/tips/uk-student-cv-checklist/) show how to use school, volunteering, and projects as evidence.",
      ] },
      { id: "skills-and-extras", heading: "Step 5: add skills and optional sections", paragraphs: [
        "The skills section is a short list of things you can do that the job needs: software, languages, licences, and methods. Keep personal qualities out of it; they belong in bullet points where you can show them. The [IT skills on a CV guide](/tips/it-skills-on-a-cv/) covers how to describe computer skills and your level.",
        "Optional sections earn their place only when they add evidence. [Hobbies and interests](/tips/hobbies-and-interests-on-a-cv/) can help a school leaver or support a specific role. [References](/tips/cv-references/) are normally supplied later, not listed on the CV.",
      ] },
      { id: "worked-example", heading: "Worked example: a complete UK CV", paragraphs: [
        "This fictional CV is for a retail supervisor applying for an assistant store manager post. The advert asked for experience leading a team, stock control, and handling customer complaints. Each of those appears in the statement and again, with evidence, in the first role.",
      ], exampleLabel: "Fictional worked example", example: "Daniel Okafor\nNottingham | 07700 900456 | daniel.okafor@example.com\n\nPersonal statement\nRetail supervisor with five years' experience in high-street fashion, the last two leading a team of nine. Reduced stock loss by a third through weekly cycle counts and resolved escalated complaints for the store. Looking for an assistant store manager role with a national retailer.\n\nWork experience\nSupervisor, Threadline Clothing, Nottingham, June 2023 – Present\n• Lead a team of nine sales assistants, writing the weekly rota and running morning briefings.\n• Introduced weekly cycle counts in two departments; stock loss fell from 2.4% to 1.6% in a year.\n• Handle escalated complaints and refunds, resolving around nine in ten without involving the manager.\n• Trained six new starters on the till system and the returns policy.\n\nSales Assistant, Threadline Clothing, Nottingham, Sept 2020 – June 2023\n• Served customers on the shop floor and fitting rooms; exceeded the store's loyalty sign-up target in 2022.\n• Opened and closed the store as a keyholder from 2022.\n\nEducation\nBTEC Level 3 Extended Diploma in Business, Nottingham College, 2018 – 2020. Distinction, Merit, Merit.\n8 GCSEs at grades 7–4, including English and Maths.\n\nSkills\nRota planning, stock control, cash handling and banking, complaint resolution, Microsoft Excel, till and EPOS systems.\n\nAdditional\nFirst Aid at Work certificate (2025). Full UK driving licence." },
      { id: "layout-and-length", heading: "Step 6: lay it out and keep it to two pages", paragraphs: [
        "Two A4 pages is the limit for most UK applications, and one is enough for a first job. If you are over, cut detail from older roles before shrinking the type; [how long a CV should be](/tips/keep-it-focused/) explains what to remove first.",
        "Use one typeface, clear section headings, and consistent dates. A plain single column is the safest layout for online application systems; see [how to make your CV ATS-friendly](/tips/ats-friendly-cv/) and [how to choose a CV template](/tips/choose-your-template/). Any of the [free CV templates](/templates/) will handle spacing and alignment for you.",
      ] },
      { id: "tailor-and-check", heading: "Step 7: tailor it, check it, and send it", paragraphs: [
        "A CV written once and sent everywhere is the most common reason for silence. For each application, rewrite the personal statement, reorder the bullet points in your most recent role so the most relevant come first, and use the advert's own words for things you have done.",
        "Then check it. Read it aloud, confirm every date and phone number, and open the PDF on a phone. The guides to [common CV mistakes](/tips/common-cv-mistakes/) and the [final CV checklist](/tips/before-you-send/) cover what to look for. If the advert asks for one, pair it with a [cover letter](/tips/how-to-write-a-cover-letter/).",
      ] },
    ],
    checklist: { heading: "How to write a CV: quick checklist", items: ["The five or six key requirements in the advert each appear on the CV with evidence.", "Sections run in the standard order, newest first.", "The personal statement is three to five lines and written for this job.", "Each recent role has three to six bullet points that start with a verb.", "Two A4 pages at most, one typeface, consistent dates.", "No photo, date of birth, or full address.", "Saved as a PDF with your name in the file name."] },
    faqs: [
      { question: "How do I write a CV for the first time?", answer: "Start with education, then list anything where you had a responsibility: part-time work, volunteering, school roles, or projects. Add a short personal statement that says what you are studying or have just finished and the kind of work you want. One page is enough." },
      { question: "What are the five main parts of a CV?", answer: "Contact details, a personal statement, work experience, education, and skills. Optional sections such as certifications, languages, volunteering, or interests come after those." },
      { question: "How long should it take to write a CV?", answer: "Allow two or three hours for a first version, most of it spent gathering dates and results. Tailoring that version to a new job should then take about twenty minutes." },
      { question: "Should I write my CV in Word or use a CV builder?", answer: "Either works. Word gives you full control but leaves spacing and alignment to you. A builder keeps the layout consistent and lets you change design without retyping. Folio's builder is free and downloads both PDF and Word files." },
      { question: "Do I need a different CV for every job?", answer: "You need one master CV and a tailored copy for each application. The facts stay the same; the personal statement, the order of bullet points, and the skills you put first change to match the advert." },
    ],
    takeaway: "Write the CV as an answer to the advert: gather your evidence, put the newest and most relevant first, keep it to two pages, and tailor the top of the page every time.",
  },
  {
    ...scheduledGuideMeta("cv-references"), title: "CV references", category: "Applications & ATS",
    relatedSlugs: ["hobbies-and-interests-on-a-cv", "how-to-write-a-cv", "before-you-send"],
    image: { kind: "template", id: "professional", alt: "Professional CV template with a formal single-column layout, where a referees section can be added at the end if an employer asks", caption: "Professional template, fictional sample content." },
    tool: { href: "/editor/", label: "Add a referees section in the builder", text: "If an employer asks for referees on the CV, rename the additional section to Referees in the free CV builder and add them there." },
    intro: "CV references are the people an employer contacts to confirm what you have told them, usually a current or former manager. On most UK applications you no longer list them on the CV itself: employers ask for work references after an interview or with a job offer. This guide explains when to include them, who to ask, and how to set referees out, with examples you can copy.",
    quickAnswer: "Leave references off your CV unless the advert asks for them. Have two referees ready, normally your current or most recent line manager and one other person who has supervised your work. When asked, give each referee's name, job title, organisation, relationship to you, email address, and phone number.",
    sections: [
      { id: "do-you-need-them", heading: "Do you need references on a CV?", paragraphs: [
        "Usually not. A UK employer takes up references late in the process, often only after a conditional offer, and will ask for the details on a form. Listing referees on the CV uses four or five lines that could carry evidence, and it sends two people's contact details to every company you apply to.",
        "The line “References available on request” is not needed either. Employers assume it. The space is better used for one more bullet point under your most recent job.",
        "There are exceptions. Schools, the NHS, care providers, and some charities ask for referees up front because of safer recruitment rules. Academic CVs list referees by convention. And if an advert or application form asks for references, give them exactly as requested.",
        "The same goes for other personal details that used to be standard. The [UK CV format guide](/tips/uk-cv-format/) lists what British employers no longer expect on the page, and if you are sending a [cover letter](/tips/how-to-write-a-cover-letter/), there is no need to mention referees there either.",
      ] },
      { id: "work-references", heading: "Who to ask for a work reference", paragraphs: [
        "A work reference carries most weight when it comes from someone who managed you directly and recently. Employers usually want two, and many specify that one must be your current or most recent employer.",
        "If you would rather your current employer did not know you are looking, say so. It is normal to write “current employer, please contact after offer” on a form, and employers are used to it.",
      ], bullets: [
        "First choice: your current or most recent line manager.",
        "Second: a manager from an earlier job, or a senior colleague who supervised your work.",
        "For a first job: a teacher, tutor, or lecturer, plus a supervisor from part-time work or volunteering.",
        "For the self-employed: a long-standing client, or your accountant for confirmation of trading.",
        "Avoid: relatives, friends, and anyone who has not seen your work in the past few years.",
      ] },
      { id: "how-to-ask", heading: "How to ask someone to be a referee", paragraphs: [
        "Always ask before giving someone's name. A referee who is surprised by the request replies slowly and vaguely, and a slow reference can delay a start date.",
        "Send a short message with the job title, the employer, and the two or three things the role is about, and attach your CV. That lets them write something specific. Check which email address and phone number they want you to use, and let them know when you expect them to be contacted.",
      ], exampleLabel: "Example message to a referee", example: "Hi Sarah,\n\nI'm applying for an assistant store manager role at Marlow & Finch and wondered if you'd be willing to be a referee. They're most interested in team leadership and stock control, so anything about the rota and the cycle counts would be really helpful.\n\nI've attached my CV. If you're happy to, could you let me know the best email and phone number to give them? They're likely to be in touch in the next two or three weeks.\n\nThanks very much,\nDaniel" },
      { id: "worked-example", heading: "CV references example: how to lay out referees", paragraphs: [
        "When an employer does ask for referees on the CV, put them at the end under the heading “Referees” or “References”. Give enough for the employer to make contact and to understand how the person knows you. This fictional CV referee example shows two referees for an experienced applicant.",
        "Keep both entries in the same format. If you are short of space, the two can sit side by side, but a single column is easier for application systems to read.",
      ], exampleLabel: "Fictional CV referee example", example: "Referees\n\nSarah Whitlock\nStore Manager, Threadline Clothing, Nottingham\nLine manager since June 2023\nsarah.whitlock@example.com | 0115 496 0123\n\nJames Adeyemi\nArea Manager, Threadline Clothing (East Midlands)\nManaged the store from 2020 to 2023\njames.adeyemi@example.com | 0115 496 0177" },
      { id: "first-job-referees", heading: "Referee examples for students and first jobs", paragraphs: [
        "With no employer to name, use people who have seen you turn up, meet deadlines, and work with others. One academic referee and one from outside school or university is a good combination.",
        "A personal or character reference, from someone such as a coach, a youth group leader, or a volunteer coordinator, is acceptable for a first job when the employer allows it. It should still be someone in a position of responsibility who is not related to you.",
      ], exampleLabel: "Fictional referee example for a school leaver", example: "Referees\n\nMrs Helen Brady\nHead of Sixth Form, Westfield Academy, Derby\nForm tutor and Business teacher, 2024 – 2026\nh.brady@example.sch.uk | 01332 496 0145\n\nMr Tom Grainger\nShop Manager, Hope Hospice Charity Shop, Derby\nSupervised my Saturday volunteering since March 2025\ntom.grainger@example.org | 01332 496 0190" },
      { id: "application-forms", heading: "References on application forms", paragraphs: [
        "Most references are now requested through an online form, not the CV. Fill in every field the form asks for, including the dates you worked with each referee, and make sure they match the dates on your CV. Mismatched dates are the most common reason a reference check comes back with questions.",
        "Many large employers only confirm job title and dates of employment as a matter of policy. That is normal and does not count against you. If you want a prospective employer to hear more, a named manager who is willing to speak informally is worth offering as well.",
        "Tell your referees when you reach the final stage, and thank them afterwards whatever the result. You may need them again.",
      ] },
      { id: "common-problems", heading: "Common problems with references", paragraphs: [
        "If a previous employer has closed down, give a former manager's personal contact details and say so, or offer payslips or a P45 as proof of employment. If you left on poor terms, choose a different manager from the same employer or a senior colleague, and be ready to explain briefly and without blame if asked.",
        "Gaps are a separate question from references. Explain them on the CV itself in a line, such as “Career break: full-time carer, 2023 – 2024”; the guide to [how to write a CV](/tips/how-to-write-a-cv/) covers where that goes, and the [final CV checklist](/tips/before-you-send/) will catch date errors before a referee does.",
      ] },
    ],
    faqs: [
      { question: "Should I put references on my CV?", answer: "Only if the advert or the employer asks for them. Otherwise leave them off and have two referees ready to supply when requested, usually after an interview." },
      { question: "How many references do I need?", answer: "Two is standard for most UK jobs. Roles working with children or vulnerable adults may ask for references covering the past five years, which can mean three or more." },
      { question: "Can I use a friend or family member as a referee?", answer: "No. Employers expect someone who has supervised your work or study. For a character reference, choose someone with standing who is not related to you, such as a coach, tutor, or volunteer coordinator." },
      { question: "What do I write if I have no work references?", answer: "Use a teacher, tutor, or lecturer and, if you can, a supervisor from volunteering, a club, or casual work. Explain the relationship in a line so the employer knows how the person knows you." },
      { question: "Can an employer give a bad reference?", answer: "A reference has to be accurate and fair. Many employers avoid opinions altogether and confirm only dates and job title. If you are worried, ask a different manager who knows your work well." },
      { question: "Is “references available on request” still used?", answer: "It is not needed. Employers know they can ask, and the line takes space you could use for evidence. Leave it out unless you have a specific reason to signal it." },
    ],
    takeaway: "Keep references off the CV unless they are requested, ask two people who have managed your work, and give them the advert and your CV so they can say something specific.",
  },
  {
    ...scheduledGuideMeta("hobbies-and-interests-on-a-cv"), title: "Hobbies and interests on a CV", category: "Writing your CV",
    relatedSlugs: ["cv-references", "how-to-write-a-cv", "your-first-cv"],
    image: { kind: "template", id: "student", alt: "Student CV template with clear section bands, where an interests section sits at the end of the page", caption: "Student template, fictional sample content." },
    tool: { href: "/cv-maker-for-students/", label: "Open the student CV maker", text: "Start with an education-first layout and rename the additional section to Interests. Free, with no sign-up." },
    intro: "Hobbies and interests on a CV are optional, and that is exactly why they are worth thinking about: a good interests section adds evidence the rest of the page cannot, and a weak one wastes two lines. This guide shows when to include the section, how to write it so it says something, and hobbies and interests CV examples for students, graduates, and experienced applicants.",
    quickAnswer: "Include hobbies and interests when you have little work experience, when an interest is relevant to the job, or when it shows a skill the role needs. Write two to four specific interests with a detail each, such as a role, a frequency, or a result, and put the section last.",
    sections: [
      { id: "when-to-include", heading: "When to include hobbies and interests", paragraphs: [
        "The test is simple: does the line tell the employer something useful that is not already on the page? For a school leaver, captaining a football team may be the best evidence of leadership they have. For a senior accountant with fifteen years of roles to describe, the same line is unlikely to earn its space.",
        "Interests also give an interviewer an easy first question. Many interviews open with one, and a specific, genuine interest lets you start by talking about something you know well.",
      ], bullets: [
        "Include them if you are a student, school leaver, or graduate with a short work history.",
        "Include them if an interest relates to the job: coding projects for a developer role, coaching for a teaching assistant post.",
        "Include them if you are changing career and an interest shows commitment to the new field.",
        "Leave them out if you are already at two pages, or if the only things you can list are generic.",
      ] },
      { id: "how-to-write", heading: "How to write the section", paragraphs: [
        "A list of single words, such as “reading, travelling, socialising”, is the version that gives the section a bad name. It describes almost everyone and proves nothing. The fix is one detail per interest: what exactly, how often, with whom, or with what result.",
        "Two to four interests is enough. Write each as a short phrase or a single line, and keep the section to two or three lines in total. Call it “Interests” or “Hobbies and interests”; either is fine.",
        "Choose with the job in mind. From everything you do outside work, pick the interests that show something the advert asks for: reliability for shift work, working with people for a customer-facing role, patience and accuracy for technical work. If you apply for a different kind of job next week, it is reasonable to swap one interest for another, as long as each one is true.",
        "Keep the tone factual. You are not trying to seem interesting; you are giving the reader one more reason to believe the rest of the page.",
      ], exampleLabel: "Before and after", example: "Before: Reading, football, cooking, travelling.\n\nAfter: Five-a-side football (captain of a Sunday league team for two seasons). Baking, including running a monthly cake stall for the school PTA. Reading modern history, currently working through a series on the Cold War." },
      { id: "what-interests-show", heading: "What different interests show an employer", paragraphs: [
        "You do not need to spell out the skill; the detail does it for you. It helps to know what each kind of interest tends to signal, so you can choose the ones that fit the job.",
      ], table: { caption: "Interests and what they suggest", head: ["Interest", "What it suggests", "Useful for"], rows: [
        ["Team sports, with a role", "Reliability, teamwork, leadership", "Retail, hospitality, graduate schemes"],
        ["Endurance sports and challenges", "Self-discipline, long-term goals", "Sales, any target-driven role"],
        ["Volunteering", "Responsibility, working with the public", "Care, education, charity, customer service"],
        ["Coding, electronics, model-making", "Problem-solving, patience, technical curiosity", "IT, engineering, technical apprenticeships"],
        ["Music, drama, debating", "Practice, performing under pressure, communication", "Teaching, client-facing roles"],
        ["Blogging, photography, design", "Creativity, self-direction, digital skills", "Marketing, media, design"],
        ["Languages and travel with a purpose", "Cultural awareness, communication", "Tourism, international business"],
      ] } },
      { id: "worked-example", heading: "Worked example: hobbies and interests for three CVs", paragraphs: [
        "Each of these fictional examples is written for a particular job. Notice that each interest carries one concrete detail, and that the choice of interests changes with the role.",
      ], exampleLabel: "Fictional hobbies and interests CV examples", example: "School leaver applying for a retail job\nInterests: Netball (goal defence for the school first team, training twice a week). Volunteering at a parkrun as a marshal most Saturdays. Drawing, with two pieces shown in the school's summer exhibition.\n\nGraduate applying for a marketing assistant role\nInterests: Running a food account on Instagram with 2,300 followers, posting three times a week. Member of the university film society committee, organising weekly screenings for around 60 people. Learning Spanish, currently at B1 level.\n\nExperienced engineer applying for a team leader post\nInterests: Coaching an under-12s rugby team, including planning sessions and managing parent volunteers. Restoring a 1972 Triumph motorcycle." },
      { id: "what-to-leave-out", heading: "Hobbies and interests to leave out", paragraphs: [
        "Leave out anything you cannot talk about for two minutes. Interviewers do ask, and an invented interest is easy to spot. Leave out, too, anything that every applicant could write: socialising with friends, watching films, listening to music.",
        "Think carefully about interests that reveal political or religious affiliation. They can be valuable evidence, for example treasurer of a faith group or a campaign organiser, but they also give a reader information they have no need for. Describe the role and the skill, and name the organisation only if you are comfortable doing so.",
        "Finally, avoid anything that suggests you will often be unavailable or unfit for the work, unless it is clearly well managed. Describing a serious sporting commitment is fine; implying you are away every other weekend may not help for a job with weekend shifts.",
      ] },
      { id: "where-it-goes", heading: "Where the section goes on the page", paragraphs: [
        "Interests go last, after skills and any certifications. The [CV structure guide](/tips/cv-structure/) shows the full order. If you are short of space, cut this section before cutting evidence from your recent work.",
        "If an interest is doing real work on your CV, such as a long-term volunteering role or a substantial personal project, consider promoting it to its own section instead. A “Volunteering” or “Projects” heading tells the reader to take it seriously. The guides to [your first CV](/tips/your-first-cv/) and [projects on a CV](/tips/projects-on-a-cv/) explain how to write those up, and [how to write a CV](/tips/how-to-write-a-cv/) covers the rest of the page.",
      ] },
    ],
    faqs: [
      { question: "Should I put hobbies and interests on my CV?", answer: "Yes if you have limited work experience or the interest is relevant to the job. No if you are already at two pages or can only list generic activities. It is always optional." },
      { question: "What are good hobbies to put on a CV?", answer: "Ones with a role, a commitment, or a result: team sports, volunteering, coaching, personal projects, performing, or learning a language. The best ones connect to something the job needs." },
      { question: "How many hobbies should I list?", answer: "Two to four. A short, specific list reads better than a long one, and each interest should have a detail attached." },
      { question: "Is it hobbies or interests on a CV?", answer: "Either heading works. “Interests” is slightly more common on UK CVs and can cover things such as reading or current affairs that are not quite hobbies." },
      { question: "Can hobbies make up for no work experience?", answer: "They cannot replace it, but they can supply the same kind of evidence: turning up, taking responsibility, and working with others. For a first CV, write the strongest ones up as you would a job, with what you did and how often." },
    ],
    takeaway: "Treat hobbies and interests as evidence, not decoration: a few specific lines that show commitment or a relevant skill, placed last, and cut first if space runs out.",
  },
  {
    ...scheduledGuideMeta("cv-structure"), title: "CV structure", category: "Writing your CV",
    relatedSlugs: ["how-to-write-a-cv", "uk-cv-format", "skills-based-cv"],
    image: { kind: "template", id: "linear", alt: "Linear CV template: a plain single-column structure with name, profile, experience, education, and skills in order", caption: "Linear template, fictional sample content." },
    tool: { href: "/templates/", label: "Pick a template with this structure", text: "Every free template follows the standard CV structure by default, and you can reorder, rename, or hide sections in the editor." },
    intro: "CV structure is the order of the sections on the page, and it matters because a recruiter reads the top third first and may not reach the rest. The standard structure for a UK CV is contact details, personal statement, work experience, education, then skills. This guide explains what each section holds, how the order changes for students and career changers, and how to check your own.",
    quickAnswer: "Use this order: name and contact details, personal statement, work experience (newest first), education, skills, then optional sections. If you are a student or recent graduate, move education above work experience. Whatever your situation, the section with your strongest evidence for this job should sit in the top half of page one.",
    sections: [
      { id: "standard-structure", heading: "The standard CV structure", paragraphs: [
        "This is the reverse-chronological structure, used for the great majority of UK applications. It works because it answers a shortlister's questions in the order they ask them: who is this, what do they do, where have they done it, and are they qualified?",
      ], table: { caption: "Standard UK CV structure", head: ["Section", "What goes in it", "Typical length"], rows: [
        ["Contact details", "Name, phone, email, town or city, LinkedIn if current", "2 lines"],
        ["Personal statement", "What you are, your strongest evidence, what you want", "3–5 lines"],
        ["Work experience", "Title, employer, dates, and bullet points, newest job first", "Half to two-thirds of the CV"],
        ["Education", "Qualification, institution, dates, result", "3–6 lines"],
        ["Skills", "Software, languages, licences, methods", "3–5 lines"],
        ["Optional sections", "Certifications, volunteering, projects, interests", "As needed"],
      ] } },
      { id: "section-by-section", heading: "What each section is for", paragraphs: [
        "Each section has one job. Keeping to it stops the same fact appearing three times and makes the page quicker to scan.",
      ], subsections: [
        { heading: "Contact details and personal statement", paragraphs: ["The header makes you reachable; nothing more. The statement beneath it is a summary of the argument the rest of the page makes. If a claim is in the statement, the proof should be in a bullet point below. See [how to write a CV personal statement](/tips/write-a-clear-profile/)."] },
        { heading: "Work experience", paragraphs: ["This is where the evidence lives. Each role needs a title, an employer, dates, and bullet points that say what you did and what came of it. Give the space to recent and relevant jobs. The guide to [describing work experience](/tips/describe-your-experience/) covers the wording."] },
        { heading: "Education and skills", paragraphs: ["Education confirms you meet the entry requirement. Skills is a quick-reference list for recruiters searching for a named tool or licence. Neither should repeat what the experience section has already shown in detail."] },
      ] },
      { id: "students-and-graduates", heading: "CV structure for students and graduates", paragraphs: [
        "If your education is more recent and more relevant than your work, it goes first. Add detail that an experienced applicant would leave out: relevant modules, a dissertation title, a final-year project, and predicted or achieved grades.",
        "Work experience follows, and it can include part-time jobs, placements, and volunteering under one heading. Projects, positions of responsibility, and interests carry more weight at this stage and can each have a short section. See [your first CV](/tips/your-first-cv/) and the [UK student CV checklist](/tips/uk-student-cv-checklist/).",
      ], bullets: ["Contact details", "Personal statement", "Education, with modules or projects", "Work experience and volunteering", "Skills", "Positions of responsibility or interests"] },
      { id: "career-changers", heading: "CV structure for career changers and gaps", paragraphs: [
        "When your most recent job title points away from the role you want, the standard structure buries your relevant evidence on page two. There are two ways to fix it.",
        "The lighter fix keeps the chronological order but adds a short “Key skills” or “Relevant experience” section between the statement and the work history, with three or four evidenced points. Most career changers should use this, because the work history stays where recruiters expect it.",
        "The heavier fix is a skills-based structure, where skills sections replace the role-by-role bullets and the work history shrinks to a list. It can suit people with long gaps or very varied work, but some recruiters distrust it. The [skills-based CV guide](/tips/skills-based-cv/) explains the trade-off and shows a full example.",
      ] },
      { id: "worked-example", heading: "Worked example: restructuring a CV", paragraphs: [
        "A fictional teaching assistant, Aisha, is applying for a learning and development coordinator role in a company. Her original CV used the standard structure, which meant the first thing a reader saw after her statement was a school job title. The restructured version adds one section and reorders one bullet list; no content is invented.",
      ], exampleLabel: "Fictional before and after structure", example: "Before\n1. Contact details\n2. Personal statement (mentions wanting to move into training)\n3. Work experience: Teaching Assistant, 2021 – Present (classroom duties listed first)\n4. Work experience: Office Junior, 2019 – 2021\n5. Education\n6. Skills\n\nAfter\n1. Contact details\n2. Personal statement (leads with designing and delivering training)\n3. Relevant experience: three evidenced points. Designed and ran six staff workshops on the new reading scheme for 25 colleagues. Built a shared library of 40 lesson resources in SharePoint. Tracked progress for 30 pupils and reported termly to the leadership team.\n4. Work experience: Teaching Assistant, 2021 – Present (training and reporting bullets moved to the top)\n5. Work experience: Office Junior, 2019 – 2021\n6. Education, including Level 3 Award in Education and Training\n7. Skills" },
      { id: "layout-rules", heading: "Layout rules that support the structure", paragraphs: [
        "Structure only helps if the reader can see it. Use the same heading style for every section, leave space between sections, and align dates in the same place for every entry. Standard heading names, such as “Work experience” and “Education”, are read correctly by application systems; inventive ones may not be.",
        "Keep to two A4 pages and avoid splitting a single job across a page break if you can. If the second page has only a few lines on it, cut back to one. [How long a CV should be](/tips/keep-it-focused/) covers what to trim, and the [UK CV format guide](/tips/uk-cv-format/) lists the British conventions on length and personal details.",
        "When you are unsure about the whole process and not only the order, start with [how to write a CV](/tips/how-to-write-a-cv/), which covers each step from reading the advert to sending the file.",
      ] },
    ],
    checklist: { heading: "Check your CV structure", items: ["Your strongest evidence for this job is in the top half of page one.", "Sections use standard names and the same heading style.", "Jobs and qualifications run newest first.", "No fact appears in more than two places.", "Optional sections each add something the main sections do not.", "The CV ends at the bottom of a page, not a few lines into a new one."] },
    faqs: [
      { question: "What is the correct structure of a CV?", answer: "Contact details, personal statement, work experience, education, and skills, in that order, with the most recent items first in each section. Students and recent graduates put education before work experience." },
      { question: "What are the three types of CV structure?", answer: "Chronological, which lists jobs newest first; skills-based (or functional), which groups evidence under skill headings; and combination, which adds a skills section to a chronological CV. Chronological is the default for UK applications." },
      { question: "Should education or experience come first?", answer: "Whichever is stronger evidence for the job. For most people with two or more years of relevant work, experience comes first. For students, graduates, and people who have just retrained, education does." },
      { question: "Where do skills go on a CV?", answer: "After work experience and education on a standard CV. Move a short key skills section up, under the personal statement, if you are changing career or the job is highly technical." },
      { question: "Does CV structure affect applicant tracking systems?", answer: "Yes. Standard section names in a single reading order are parsed most reliably. Unusual headings, tables, and text boxes can cause sections to be misread or skipped." },
    ],
    takeaway: "Start from the standard CV structure and change it only to move your strongest evidence higher. A reader should find the reason to shortlist you without turning the page.",
  },
  {
    ...scheduledGuideMeta("cv-summary-examples"), title: "CV summary examples", category: "Profile & positioning",
    relatedSlugs: ["write-a-clear-profile", "how-to-write-a-cv", "personal-statement-word-count"],
    image: { kind: "example", id: "customer-service", alt: "Customer service CV example with a short personal summary beneath the name and contact details", caption: "A fictional customer service CV from our CV examples." },
    tool: { href: "/resume-summary-builder/", label: "Draft a summary in the builder", text: "Enter your role, strengths, and one achievement and get three editable summary drafts. It also has templates for US resume summaries." },
    intro: "These CV summary examples show what a good personal summary looks like for ten different situations, from a school leaver to a senior manager. A CV summary is the three or four lines at the top of the page that tell an employer what you do and why you are worth reading about. Use the examples for their shape, then write your own with the three-sentence method below.",
    quickAnswer: "A CV summary is 50 to 80 words in three sentences: what you are, your best evidence, and what you want next. On a UK CV it is also called a personal summary, personal statement, or profile. Make it specific enough that it could not sit on anyone else's CV.",
    sections: [
      { id: "what-is-a-cv-summary", heading: "What is a CV summary?", paragraphs: [
        "A CV summary is a short paragraph directly under your name and contact details. It is the same thing UK employers call a personal statement or personal profile; “summary” and “personal summary” are simply the terms some people search for and some CV templates use.",
        "Its job is to help a busy reader decide to keep going. It does that by answering three questions at once: what kind of applicant is this, are they any good, and do they want this job?",
      ] },
      { id: "three-sentence-method", heading: "How to write a personal summary in three sentences", paragraphs: [
        "Write one sentence for each of the three questions. Do not worry about polish on the first pass; get the facts down and tighten afterwards.",
        "Then test it. Cover your name and ask whether the summary could describe a colleague. If it could, replace the most general phrase with a number, a named tool, or a specific setting. The guide to [writing a CV personal statement](/tips/write-a-clear-profile/) goes further into tailoring and common mistakes.",
      ], bullets: [
        "Sentence 1, what you are: job title or stage, field, and years of experience if relevant.",
        "Sentence 2, your evidence: one result, responsibility, or specialism that the job advert would care about.",
        "Sentence 3, what you want: the role or setting you are aiming for, in the employer's terms.",
      ] },
      { id: "worked-example", heading: "Worked example: building a summary step by step", paragraphs: [
        "Here is the method applied for a fictional warehouse operative, Marcus, applying for a team leader post. The first draft is honest but vague. Each pass adds one specific detail from his real experience.",
      ], exampleLabel: "Fictional worked example", example: "Draft 1\nHardworking warehouse operative with lots of experience. Good at working in a team and meeting targets. Looking for a new challenge.\n\nDraft 2: name the setting and the scale\nWarehouse operative with six years' experience in a 24-hour grocery distribution centre. Good at working in a team and meeting targets. Looking for a team leader role.\n\nDraft 3: add the evidence\nWarehouse operative with six years' experience in a 24-hour grocery distribution centre. Consistently pick at 105% of target and have trained 14 new starters as a shift buddy. Hold a counterbalance forklift licence and am looking for a team leader role on nights." },
      { id: "early-career-examples", heading: "CV summary examples: early career", paragraphs: [
        "Without a long work history, the summary leans on study, part-time work, and direction. Say what you want clearly; employers hiring at this level are looking for interest and reliability.",
      ], subsections: [
        { heading: "School leaver", paragraphs: ["Recent school leaver with eight GCSEs including English and Maths at grade 6. Worked Saturdays at a garden centre for a year, serving customers and restocking. Looking for a full-time customer service apprenticeship."] },
        { heading: "University student seeking a placement", paragraphs: ["Second-year mechanical engineering student at the University of Sheffield, averaging 68%. Designed and tested a gearbox housing in SolidWorks for the Formula Student team. Seeking a 12-month industrial placement in automotive design from July."] },
        { heading: "Graduate", paragraphs: ["Psychology graduate (2:1) with a year's part-time experience as a support worker for adults with learning disabilities. Completed a dissertation on workplace wellbeing using survey data from 140 participants. Looking for an HR assistant role with a route to CIPD qualification."] },
      ] },
      { id: "experienced-examples", heading: "Personal summary examples: experienced applicants", paragraphs: [
        "With experience, the summary gets more selective, not longer. Lead with the work you are best known for and one result that proves it.",
      ], subsections: [
        { heading: "Administrator", paragraphs: ["Office administrator with four years' experience supporting a 30-person surveying practice. Manage diaries, supplier invoices, and the office's Microsoft 365 set-up. Looking for an office manager role in professional services."] },
        { heading: "Customer service adviser", paragraphs: ["Customer service adviser with three years in a utilities contact centre, handling around 60 calls and chats a day. Hold a quality score of 92% and act as the team's point of contact for billing escalations. Seeking a senior adviser or team coach position."] },
        { heading: "Registered nurse", paragraphs: ["Registered adult nurse with five years' experience on a 28-bed acute medical ward. Mentor student nurses and led the ward's switch to electronic observations. Looking for a band 6 post in acute or emergency care."] },
        { heading: "Software developer", paragraphs: ["Full-stack developer with four years' experience building booking systems in TypeScript, React, and Node.js. Cut page load time on the main checkout from 4.1 to 1.8 seconds. Looking for a mid-level role on a product team."] },
        { heading: "Senior manager", paragraphs: ["Operations manager with twelve years in food manufacturing, currently responsible for three production lines and 85 staff. Raised line efficiency from 71% to 83% over two years while holding the site's safety record. Seeking a head of operations role."] },
      ] },
      { id: "change-and-return-examples", heading: "Summary examples for a career change or return to work", paragraphs: [
        "Here the third sentence matters most, because your job titles will not explain your direction for you. Name the new field and connect your past to it.",
      ], subsections: [
        { heading: "Career changer", paragraphs: ["Secondary science teacher of seven years moving into data analysis. Built the department's assessment tracker in Excel and Power BI, used by twelve staff to report on 900 pupils. Recently completed the Google Data Analytics certificate and am seeking a junior analyst role."] },
        { heading: "Returning after a break", paragraphs: ["Payroll administrator with six years' experience running monthly payroll for up to 400 employees in Sage. Returning to work after three years as a full-time parent, with a refreshed CIPP payroll certificate completed this year. Looking for a part-time payroll role."] },
      ] },
      { id: "us-resumes", heading: "Writing for a US resume instead", paragraphs: [
        "American employers call this paragraph a resume summary or professional summary. The method is the same, with US spelling and usually no sentence about what you want. The [resume summary builder](/resume-summary-builder/) has templates written for that market.",
        "Once the summary is done, the rest of the page has to back it up. [How to write a CV](/tips/how-to-write-a-cv/) covers every section in order, and the [personal statement word count guide](/tips/personal-statement-word-count/) shows how to cut a summary that has grown too long.",
      ] },
    ],
    faqs: [
      { question: "What is a good summary for a CV?", answer: "One that names your role, gives a specific piece of evidence, and says what you are looking for, in about 50 to 80 words. If it could be copied onto someone else's CV unchanged, it is too general." },
      { question: "Is a CV summary the same as a personal statement?", answer: "On a CV, yes. Personal statement, personal profile, personal summary, and CV summary all mean the short paragraph at the top. A UCAS personal statement for university is a different, much longer document." },
      { question: "How long should a personal summary be?", answer: "Three to five lines on the page, or roughly 50 to 80 words. Experienced applicants should not write more than juniors; they should be more selective." },
      { question: "Should a CV summary be in the first or third person?", answer: "Leave the pronoun out. “Office administrator with four years' experience” reads better than “I am an office administrator” or “Priya is an office administrator”." },
      { question: "Do I need a summary if I have no experience?", answer: "It helps. Use it to say what you are studying or have just finished, one thing that shows you are reliable, and the kind of role you want." },
    ],
    takeaway: "A CV summary is three sentences: what you are, your best evidence, and what you want. Keep it specific to you and to the job, and let the rest of the CV prove it.",
  },
];
