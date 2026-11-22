// Written for each example page only: why the example CV works, section by section, and
// job-specific questions for examples that had none. Every note refers to the fictional CV
// shown in full on the same page, so nothing here is shared between jobs.

export const exampleWhy: Record<string, string[]> = {
  "nurse": [
    "The headline reads “Registered Nurse (Adult)”, so registration and field of practice are clear before the reader reaches the profile.",
    "Each ward entry gives the setting and the scale (a 28-bed acute unit, up to eight patients a shift), which tells a nurse manager how busy the work really was.",
    "Clinical safety shows up as actions rather than adjectives: escalating deteriorating patients with NEWS2, and medication rounds in line with NMC standards.",
    "Certifications list NMC registration and Immediate Life Support with their years, the two details a recruiter checks first.",
  ],
  "teacher": [
    "The headline carries QTS, and the profile names the key stages, the current year group, and the maths lead role in three short sentences.",
    "The current post combines class teaching with a whole-school responsibility, which is exactly what a school recruiting a subject lead looks for.",
    "Assessment appears as practice rather than a buzzword: formative assessment used to find gaps and run small-group sessions.",
    "Safeguarding and paediatric first aid are listed with dates, because schools check both during safer recruitment.",
  ],
  "software-developer": [
    "The profile names the stack (TypeScript, React, Node.js) in the first line, so a recruiter can match it against the advert immediately.",
    "Two bullets carry measurable results, a 40% faster page load and fewer release-day bugs after end-to-end tests, instead of a list of duties.",
    "Mentoring is mentioned briefly through code review and pairing, signalling seniority without overclaiming a lead title.",
    "The personal project shows a skill the day job does not (offline-first storage with IndexedDB), so it adds evidence rather than repeating it.",
  ],
  "customer-service": [
    "Volume and quality sit side by side: around 60 contacts a day and a satisfaction score above 92% across 12 months.",
    "The channels (calls, emails, live chat) and query types (billing, meter readings, payments) match the wording of most contact-centre adverts.",
    "Coaching new starters supports the stated aim of moving into a team leader role, so the profile and the evidence agree.",
    "The earlier bookshop job is kept short, with the phone and email orders that relate to service work.",
  ],
  "retail-assistant": [
    "Education sits above experience because the A levels are recent, but the two retail jobs still fill most of the page.",
    "“Up to 150 customers a shift on busy Saturdays” and balanced tills at close turn ordinary shop work into specific, checkable evidence.",
    "The mystery shopper result gives a store manager outside proof of good service, which is worth more than calling yourself friendly.",
    "Availability for weekends and evenings is in the profile, because rota flexibility is often the first thing a shop manager filters on.",
  ],
  "care-assistant": [
    "The profile states the Care Certificate and a current enhanced DBS check, so the two usual starting requirements are answered at once.",
    "Each role names the setting (residential home, home care) and the people supported, including residents living with dementia.",
    "Medication is described precisely, administered as a trained senior and recorded on the electronic system, rather than as a vague “helped with medication”.",
    "Training is listed with years, which shows the knowledge is current, and the Level 3 Diploma supports the senior job title.",
  ],
  "administrator": [
    "The profile names the sectors (property and legal) and the core tasks, so the reader knows what kind of office this person has run.",
    "Numbers give the work a scale: three directors' diaries and around 200 supplier invoices a month.",
    "The shared-mailbox change shows initiative with a clear result, faster replies to tenants, which separates this CV from a list of duties.",
    "The Excel certification backs up the claim of advanced Microsoft 365 skills in the profile with something an employer can check.",
  ],
  "accountant": [
    "The headline and profile state the CIMA qualification, so a finance recruiter can shortlist on it without reading further.",
    "Month-end close is given a size and a deadline: a £40m business, with accounts delivered within five working days.",
    "The Power BI dashboard shows the step from preparing numbers to helping managers use them, which is what a business partnering role asks for.",
    "The assistant accountant role lists the technical groundwork (journals, accruals, reconciliations, VAT) that a hiring manager wants to see covered.",
  ],
  "project-manager": [
    "Scope is clear from the profile: teams of up to 15, budgets up to £2m, and financial services as the sector.",
    "The lead bullet names a real deliverable, an online claims journey launched on time and within budget, rather than “managed projects”.",
    "PRINCE2 and Scrum certifications appear in the profile and the certifications section, covering both traditional and agile adverts.",
    "The coordinator role shows the path into project management through RAID logs, workshops, and user acceptance testing.",
  ],
  "marketing-executive": [
    "The headline result, growing an email list from 12,000 to 40,000 subscribers, appears in both the profile and the experience, so it is impossible to miss.",
    "Channels and tools are named the way adverts name them: email, paid social, GA4, Meta Ads Manager, and Klaviyo.",
    "Budget responsibility is mentioned with the measure that matters to an employer, cost per acquisition.",
    "The agency role adds client reporting and research, which shows range beyond a single in-house brand.",
  ],
  "warehouse-operative": [
    "Pick rate and accuracy are given as figures (110% of target, 99.8% accuracy), the two numbers a shift manager cares about most.",
    "Both truck licences are listed with the training body and year, so an employer knows which equipment the candidate can use from day one.",
    "Being offered a permanent contract after three months as an agency worker is concrete proof of reliability.",
    "Shift flexibility, including nights and overtime, is in the profile, where warehouse recruiters look for it first.",
  ],
  "receptionist": [
    "The profile covers two settings, healthcare and hospitality, which widens the range of front-desk jobs this CV suits.",
    "Around 80 appointments a day gives the reader a sense of how busy the desk is, and the systems used are named.",
    "Reducing missed appointments with reminders is a real improvement, not just a duty, and a practice manager will notice it.",
    "Complaint handling appears with how it was done, politely and with escalation to the duty manager, which shows judgement.",
  ],
  "student": [
    "Education leads, with the expected classification and three relevant modules, because the degree is the strongest evidence so far.",
    "The part-time job shows trust (opening the store and cashing up) and training others, both useful for a graduate scheme.",
    "The society treasurer role turns a hobby into evidence of budget responsibility, with a £6,000 budget and 12 trips.",
    "The consultancy project explains the team size, the method, and the outcome: two recommendations adopted by the charity's trustees.",
  ],
  "data-analyst": [
    "The tools that adverts ask for (SQL, Power BI, Python) are in the profile's second sentence, and each one appears again in a bullet.",
    "Automating a monthly report in Python is tied to a time saving, two days a month for the finance team.",
    "The note about checking data quality before anyone sees a number is backed up by the cleaning and reconciliation work in the earlier role.",
    "The Power BI certification gives outside confirmation of the main reporting tool listed in the skills.",
  ],
  "graphic-designer": [
    "The profile names the kinds of work (brand identity, packaging, campaign artwork) and the client sectors, which tells a studio where this designer fits.",
    "Bullets describe outputs a reader can picture: packaging for 12 snack products and campaign artwork adapted to more than 20 formats.",
    "Print production experience, from prepress to colour proofs, shows the designer can take work all the way to finished files.",
    "The volunteer theatre rebrand adds a complete identity project, which a portfolio can then show in detail.",
  ],
  "frontend-developer": [
    "Accessibility is specific: the WCAG 2.2 AA level and the keyboard and screen reader fixes that met it.",
    "Performance work has a before and after, Largest Contentful Paint down from 4.1 s to 1.9 s, with the method used.",
    "Maintaining a design system used by three product teams shows the developer builds for other developers, not just for one page.",
    "The open-source colour contrast helper matches the accessibility focus in the profile, so the side project supports the main story.",
  ],
};

export const exampleFaqs: Record<string, { question: string; answer: string }[]> = {
  "nurse": [
    { question: "Should I put my NMC PIN on my nursing CV?", answer: "You can, and many nurses do, usually beside the registration entry. If you would rather not share it on a document you send widely, write that your NMC registration is current and the PIN is available on request. Employers check the register during recruitment either way." },
    { question: "Do NHS jobs accept a CV?", answer: "Many NHS trusts recruit through NHS Jobs, where you complete an application form instead of uploading a CV. The work you put into your CV still pays off: reuse the same examples in the supporting information section, written against each point in the person specification." },
    { question: "What should a newly qualified nurse put on a CV?", answer: "Lead with your degree and expected registration date, then give each placement its own short entry: the setting, the length, and the skills you practised under supervision. Your final placement usually deserves the most detail. Add any extra training, such as basic life support, with its date." },
  ],
  "teacher": [
    { question: "Do schools in the UK ask for a teacher CV?", answer: "State schools usually ask for an application form with a supporting statement, so the CV is often not sent. A CV is still useful for supply agencies, independent and international schools, and as the source you copy from when you fill in each form." },
    { question: "Where should QTS go on a teacher CV?", answer: "Put it in your headline, as this example does, and under education with the year it was awarded and your teacher training route. Schools verify qualifications during safer recruitment checks, so make sure the details match your certificate." },
    { question: "How can I show pupil progress without sharing pupil data?", answer: "Describe results at class or group level and never name a pupil. For example, say how many of a small intervention group reached the expected standard, or how a whole-class reading score changed over a term. Keep figures accurate and agreed with your school if in doubt." },
  ],
  "software-developer": [
    { question: "Should I put my GitHub profile on a developer CV?", answer: "Yes, if it holds work you would be happy for a hiring manager to read. Pin two or three repositories with clear README files, and link a specific project from the CV rather than only your profile page. An empty or abandoned account is better left off." },
    { question: "How many programming languages should I list?", answer: "Only the ones you could discuss confidently in a technical interview. Group them by area, as this example does with languages, frontend, backend, and tools, and make sure the main ones also appear in your experience bullets with something you built." },
    { question: "Do I need a computer science degree to get a developer job?", answer: "Not always. Many UK employers hire on demonstrable experience, so a bootcamp, an apprenticeship, or self-taught projects can take the place of a degree on the page. Put your strongest evidence first: shipped work, then projects, then education." },
  ],
  "retail-assistant": [
    { question: "What if I have never worked in a shop?", answer: "Use what you have: school or college, volunteering, a charity shop shift, or a school enterprise project. Describe tasks that match retail work, such as handling money, helping people, or keeping things organised. The [CV with no experience](/cv-with-no-experience/) page shows a full example." },
    { question: "Should I put my availability on a retail CV?", answer: "Yes. Shop managers build rotas around availability, so a clear line such as “available weekends, evenings, and full time in the school holidays” can decide whether you get a call. Put it in your profile or in an additional section near the end." },
    { question: "How long should a retail assistant CV be?", answer: "One page is usually enough. Keep the most recent shop job detailed, shorten older roles to one or two lines, and leave out anything that does not help a store manager picture you on the shop floor." },
  ],
  "care-assistant": [
    { question: "Do I need qualifications to become a care assistant?", answer: "Not to start. In England, new care workers usually complete the Care Certificate during their induction, and many employers then support a Level 2 or Level 3 diploma. On your CV, list any care training you already have and say you are happy to complete more." },
    { question: "Should I mention my DBS check on my CV?", answer: "Yes. Say that you hold an enhanced DBS check and whether it is on the DBS Update Service, which lets a new employer check it online. Most employers still run their own check before you start." },
    { question: "Can I include caring for a family member?", answer: "Yes, as unpaid carer experience. Describe what you did, such as personal care, medication prompts, appointments, and keeping records, in the same way as a paid role, and give the dates. It shows a care employer the practical skills they need." },
  ],
  "marketing-executive": [
    { question: "Should a marketing CV include a portfolio link?", answer: "Yes, where you have work to show. Link to a short page or PDF with three or four campaigns, each with the goal, your part in it, and the result. Make sure anything you share is public or approved by the client." },
    { question: "How do I show marketing results honestly?", answer: "Use figures you were responsible for and give them context: the starting point, the result, and the time it took, as this example does with the email list. If a result came from a team campaign, say what your own part was." },
    { question: "Which marketing tools should I list?", answer: "The ones in the job advert that you have actually used, named the way the advert names them. Group them by channel or by purpose, and back up the important ones with an experience bullet that shows what you did with them." },
  ],
  "warehouse-operative": [
    { question: "How should I list forklift licences on a CV?", answer: "Name each truck type, such as counterbalance or reach truck, with the accrediting body and the year, for example RTITB. Put them under certifications and mention the main one in your profile, so it is visible in a quick scan." },
    { question: "How can I show I'm reliable on a warehouse CV?", answer: "Give evidence an employer can check: your pick rate against target, your accuracy, a permanent contract offered after agency work, or being asked to train new starters. Reliability stated as a figure is far more convincing than the word alone." },
    { question: "Should I say which shifts I can work?", answer: "Yes. Warehouses run days, nights, and rotating patterns, and recruiters often filter on availability first. Add a short line to your profile, such as “available for nights, weekends, and overtime”." },
  ],
  "student": [
    { question: "Should a student CV include A levels?", answer: "Yes, with grades, until you have finished your degree. Once you graduate, keep them to a single line under your degree, since employers will then look at your classification and modules first." },
    { question: "Should I put a predicted degree classification on my CV?", answer: "If it helps, yes. A predicted or on-track 2:1 or first is useful for graduate schemes that ask for one. Write it as “on track for” or “predicted”, and leave it out if it does not support your application." },
    { question: "How long should a student CV be?", answer: "One page is ideal and two is the maximum. Use the space for evidence: your degree and relevant modules, part-time work, society roles, and projects with clear outcomes." },
  ],
  "data-analyst": [
    { question: "Do I need a portfolio as a data analyst?", answer: "It helps, especially early in your career. A GitHub repository or a public dashboard with a short write-up of the question, the method, and what you found shows employers how you think. The [data analyst resume projects guide](/tips/data-analyst-resume-projects/) explains what to include." },
    { question: "Which data skills should come first on my CV?", answer: "Usually SQL, then the reporting tool the employer uses, such as Power BI or Tableau, then Python or R. Match the order to the advert, and show each main skill in a bullet with the business question it answered." },
    { question: "How do I describe analysis work without sharing confidential figures?", answer: "Describe the scale and the outcome in general terms, such as “across 40 stores” or “saved the finance team two days a month”, rather than quoting revenue or customer numbers. Leave out anything covered by a confidentiality agreement." },
  ],
  "graphic-designer": [
    { question: "Should a graphic designer's CV be creative?", answer: "Readable first, distinctive second. Your portfolio shows your design range; the CV needs to be easy to scan and still look considered. A layout with one strong typographic idea, such as the Atelier template used here, usually works better than a heavily illustrated page." },
    { question: "Where should my portfolio link go?", answer: "In the header with your contact details, so it is visible without scrolling. Use a short, clean link to a site or a PDF, and check that it opens on a phone." },
    { question: "Should I send my design CV as a PDF or Word file?", answer: "Send the PDF unless the employer asks for Word, because a PDF keeps your layout and type exactly as you set them. Check the file size if you are uploading to an application portal, and keep it to one or two pages." },
  ],
  "frontend-developer": [
    { question: "How should I show accessibility skills on a frontend CV?", answer: "Name the standard and what you actually did: the WCAG level you worked to, the issues you fixed, and the tools you tested with. A specific example, such as fixing keyboard navigation across a checkout, says more than listing “accessibility” as a skill." },
    { question: "How do I describe performance work?", answer: "Give a before and after for a metric people recognise, such as Largest Contentful Paint, and say how you achieved it. This example does that with code splitting and image optimisation." },
    { question: "Should I list every framework I have tried?", answer: "No. List the frameworks you have shipped production work with, and mention others only if the advert asks for them and you could talk about them in an interview. A short, honest list is easier to trust." },
  ],
};
