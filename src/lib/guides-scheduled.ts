import type { Guide } from "./guide-types";
import { scheduledGuideMeta, scheduledUkGuides } from "./guides-scheduled-uk";

// Posts that go live on a date (see scheduled-pages.ts): the US pillar and no-experience posts,
// and three UK posts on skills, structure, and length. The other UK posts are in guides-scheduled-uk.ts.
const moreScheduledGuides: Guide[] = [
  {
    ...scheduledGuideMeta("how-to-write-a-resume"), title: "How to write a resume for a job", category: "Writing your resume",
    relatedSlugs: ["us-resume-format", "us-first-job-resume", "tailor-resume-to-job-description"],
    image: { kind: "template", id: "clarity", alt: "Clarity resume template with a plain single-column layout, standard headings, and dates aligned to the right", caption: "Clarity template, fictional sample content." },
    tool: { href: "/editor/", label: "Write your resume in the free builder", text: "Work through each section in the free resume builder and download a PDF or Word file. No sign-up, payment, or watermark." },
    intro: "Knowing how to write a resume for a job starts with one idea: the resume is not your life story, it is your case for this particular position. US employers expect one page for most applicants, clear standard headings, and bullet points that show results. This guide takes you through each section in order, with a full worked example and the checks to run before you apply.",
    quickAnswer: "Use five sections in this order: contact information, a two-to-three-line summary, work experience with the newest job first, education, and skills. Keep it to one page unless you have more than ten years of relevant experience, start each bullet point with an action verb, and adjust the summary and top bullets to match each job posting.",
    sections: [
      { id: "start-with-the-posting", heading: "Start with the job posting", paragraphs: [
        "Read the posting twice before you write. The first time, note the job title and the three or four responsibilities listed first. The second time, underline the tools, certifications, and phrases that appear more than once. Those are the terms a recruiter will search for and the experience they most want to see.",
        "Then list what you have that answers each one. Where you have direct experience, plan to say so near the top of the resume. Where you have something close, plan to describe it accurately in the posting's language. Where you have nothing, leave it out; a gap is better than a claim you cannot support in an interview.",
      ] },
      { id: "contact-and-summary", heading: "Contact information and summary", paragraphs: [
        "Put your name, phone number, email address, and city and state at the top, with a LinkedIn URL if your profile is current. US resumes do not include a photo, date of birth, marital status, or a full street address.",
        "Below that, write a summary of two or three lines: your job title and years of experience, your strongest result or specialty, and the tools or setting the posting cares about. Students and career changers can use an objective instead, which names the role they are aiming for. The [resume summary builder](/resume-summary-builder/) produces drafts from your own details.",
      ], exampleLabel: "Fictional summary", example: "Customer support specialist with four years of experience in SaaS, handling 50+ tickets a day in Zendesk with a 96% satisfaction rating. Known for writing the help center articles that cut repeat billing questions by a quarter." },
      { id: "work-experience", heading: "Work experience", paragraphs: [
        "List jobs in reverse chronological order. Each entry has your title, the employer, the city and state, and the dates as month and year. Under it, write three to five bullet points for recent jobs and one or two for older ones.",
        "A strong bullet has an action, an object, and a result: what you did, to what, and what changed. Use numbers where you know them, such as volumes, percentages, dollar amounts, or time saved, and never invent them. The guide to [resume action verbs and bullet points](/tips/resume-action-verbs-and-bullet-points/) has patterns to follow.",
      ], bullets: [
        "Weak: Responsible for answering customer emails.",
        "Better: Answered 50+ customer emails a day about billing and account access.",
        "Strong: Resolved 50+ billing and account tickets a day in Zendesk, maintaining a 96% satisfaction rating over two years.",
      ] },
      { id: "education-and-skills", heading: "Education and skills", paragraphs: [
        "For education, give the degree, the school, its location, and your graduation date. Include your GPA only if it is 3.5 or above or the posting asks for it. Recent graduates can add honors, relevant coursework, and a senior project; after a few years of work, one or two lines is enough. High school goes on a resume only if it is your highest level of education.",
        "The skills section is a short, scannable list: software, programming languages, equipment, languages you speak, and certifications. Group them if you have more than eight. Leave out soft skills such as “team player”; show those in your bullet points instead.",
      ] },
      { id: "worked-example", heading: "Worked example: a complete resume", paragraphs: [
        "This fictional resume is for a customer support specialist applying for a senior support role. The posting asked for Zendesk experience, knowledge base writing, and mentoring. Each one appears in the summary or the first job, with a number attached.",
      ], exampleLabel: "Fictional worked example", example: "JORDAN REYES\nDenver, CO | (720) 555-0118 | jordan.reyes@example.com | linkedin.com/in/jordanreyes-example\n\nSUMMARY\nCustomer support specialist with four years of experience in SaaS, handling 50+ tickets a day in Zendesk with a 96% satisfaction rating. Wrote the help center articles that cut repeat billing questions by a quarter. Mentor to new hires on the support team.\n\nEXPERIENCE\nCustomer Support Specialist, Brightdesk Software, Denver, CO, March 2023 – Present\n• Resolve 50+ billing and account tickets a day by email and chat, with a 96% satisfaction rating over two years.\n• Wrote 22 help center articles on billing; repeat billing tickets fell 25% in six months.\n• Mentor four new hires through their first 90 days, reviewing tickets weekly.\n• Flagged a recurring invoice error to engineering that affected 300 accounts; fixed within one release.\n\nCustomer Service Representative, Alpine Outfitters, Boulder, CO, June 2021 – February 2023\n• Answered 60+ calls a day on orders, returns, and shipping for an online outdoor retailer.\n• Earned the team's quarterly service award twice in 2022.\n\nEDUCATION\nB.A. in Communication, University of Colorado Boulder, May 2021\n\nSKILLS\nZendesk, Intercom, Salesforce, Jira, Google Workspace, knowledge base writing, conversational Spanish." },
      { id: "format-and-length", heading: "Format, length, and file type", paragraphs: [
        "One page is the standard for students, recent graduates, and anyone with under ten years of experience. Two pages are acceptable when the second page holds relevant experience, not filler. Use one professional font at 10 to 12 points, margins of at least half an inch, and the same date format throughout.",
        "A single-column layout with standard headings is read most reliably by applicant tracking systems; the [ATS-friendly resume guide](/tips/ats-friendly-cv/) explains why. The [US resume format guide](/tips/us-resume-format/) covers conventions in more detail. Note that Folio's PDF downloads are A4, not US Letter, so use the Word download if an employer requires Letter size.",
        "Save the file as a PDF unless the posting asks for Word, and name it with your name and the word resume, such as “Jordan-Reyes-Resume.pdf”.",
      ] },
      { id: "tailor-each-application", heading: "Tailor it for each application", paragraphs: [
        "Keep a master resume with everything on it, and make a copy for each job. In the copy, rewrite the summary, move the most relevant bullets to the top of each role, and reorder the skills list to match the posting. Twenty minutes of tailoring does more than another hour of polishing a general version.",
        "The guide to [tailoring a resume to a job description](/tips/tailor-resume-to-job-description/) shows the process step by step, and the [resume keyword checker](/resume-keyword-checker/) compares your wording with the posting in your browser.",
        "Starting out? [How to make a resume for your first job](/tips/us-first-job-resume/) and [what to put on a resume with no experience](/tips/resume-with-no-experience/) adapt this structure for applicants with little or no paid work.",
      ] },
    ],
    checklist: { heading: "Before you send your resume", items: ["One page, or two with relevant experience on both.", "Contact information is current and the email address is professional.", "The summary names the job title in the posting.", "Every bullet starts with a verb, and recent roles include numbers.", "Dates use the same format everywhere.", "No photo, age, or full street address.", "The file is a PDF or Word document named with your name."] },
    faqs: [
      { question: "How do I write a resume with no experience?", answer: "Lead with education, then list volunteering, school activities, projects, and informal work under an experience heading. Describe each with dates and two or three bullet points. Our guide to resumes with no experience has a full example." },
      { question: "How long should a resume be?", answer: "One page for most applicants. Two pages are fine with more than ten years of relevant experience or for roles that expect detail, such as federal jobs or senior technical positions." },
      { question: "What is the best resume format?", answer: "Reverse chronological: newest job first. It is what US recruiters expect and what applicant tracking systems read most reliably. Use a skills-led format only if your work history does not show what you can do." },
      { question: "Should I include a summary or an objective?", answer: "A summary if you have experience in the field; an objective if you are a student, a recent graduate, or changing careers. Either should be two or three lines and written for the specific job." },
      { question: "Is a resume the same as a CV?", answer: "In the US, a resume is a one-to-two-page summary for most jobs, and a CV is a longer academic record. In the UK and many other countries, CV means what Americans call a resume." },
    ],
    takeaway: "Write the resume for the posting in front of you: one page, standard sections, bullets that show results, and a summary that answers the job title.",
  },
  {
    ...scheduledGuideMeta("resume-with-no-experience"), title: "What to put on a resume with no experience", category: "Students and first jobs",
    relatedSlugs: ["us-first-job-resume", "high-school-student-resume", "skills-for-a-first-job-resume"],
    image: { kind: "template", id: "student", alt: "Student resume template with education first and clear section bands for activities and skills", caption: "Student template, fictional sample content." },
    tool: { href: "/cv-with-no-experience/", label: "Build a no-experience resume", text: "Start from an education-first layout made for first resumes, fill in your details, and download a PDF. Free, no sign-up." },
    intro: "If you are wondering what to put on a resume with no experience, the answer is everything that shows you can be relied on: school, activities, volunteering, informal work, and skills. Employers hiring for entry-level jobs do not expect a work history. They want to know that you will show up, learn quickly, and treat customers well. This guide shows how to turn what you already have into a one-page resume, with a full teenager example.",
    quickAnswer: "Put these on a resume with no experience, in this order: contact information, a two-line objective with your availability, education, an experience section covering volunteering, clubs, sports, and informal jobs such as babysitting, and a short skills list. Describe each activity the way you would a job: what you did, how often, and for how many people.",
    sections: [
      { id: "what-counts", heading: "What counts as experience", paragraphs: [
        "“Experience” on a first resume does not mean paid employment. It means any time you had a responsibility and someone else depended on you. Most teenagers and students have more of this than they think; they just have not written it down as work.",
        "Make a list before you start. For each item, note when you did it, how often, and anything you can count: people served, money handled, hours a week, events organized.",
      ], bullets: [
        "Informal work: babysitting, pet sitting, lawn mowing, snow shoveling, tutoring, helping in a family business.",
        "Volunteering: food banks, animal shelters, church or community events, youth sports coaching.",
        "School activities: clubs, student government, yearbook, band, theater, robotics.",
        "Sports: team membership, captaincy, managing equipment or schedules.",
        "Projects: a science fair entry, a website, a fundraiser, an online store.",
      ] },
      { id: "sections-in-order", heading: "The sections to use, in order", paragraphs: [
        "A no-experience resume uses the same sections as any other, with education moved up and the experience heading widened. One page is the right length; do not stretch it with large fonts or pad it with a list of personal qualities.",
      ], subsections: [
        { heading: "Contact information", paragraphs: ["Name, phone number, email address, and city and state. Use an email address based on your name. Leave out your age, photo, and street address."] },
        { heading: "Objective", paragraphs: ["Two lines: who you are, the job you want, and when you can work. Availability matters more than anything else for part-time roles, so state it plainly."] },
        { heading: "Education", paragraphs: ["Your school, city and state, and expected graduation date. Add your GPA if it is 3.5 or higher, plus honor roll, relevant classes, or awards."] },
        { heading: "Experience", paragraphs: ["Call it “Experience” or “Activities and Experience”. List each item with a title, the organization or setting, and dates, then two or three bullet points."] },
        { heading: "Skills", paragraphs: ["Five to eight things you can actually do: software, languages, cash handling, equipment, certifications such as CPR or a food handler card."] },
      ] },
      { id: "describe-activities", heading: "How to describe activities like jobs", paragraphs: [
        "The difference between a weak first resume and a strong one is rarely the activities themselves. It is whether they are described with specifics. Give each one a title, start each bullet with a verb, and add a number wherever you honestly can.",
        "Do not exaggerate. “Babysitter” is a perfectly good title; “Childcare Specialist” invites questions you will not enjoy. The [first-job skills guide](/tips/skills-for-a-first-job-resume/) explains how to connect each activity to a skill an employer wants.",
      ], exampleLabel: "Before and after", example: "Before: Babysitting. Helped at church. Soccer team.\n\nAfter: Babysitter, three neighborhood families, 2024 – Present. Care for children ages 2 to 9 on weekday evenings, preparing dinner and supervising homework.\n\nVolunteer, Grace Community Food Pantry, Sept 2025 – Present. Sort donations and pack around 80 grocery boxes every Saturday morning with a team of six.\n\nMidfielder, Roosevelt High School JV Soccer, 2024 – Present. Attend five practices a week during the season; voted team captain for 2026." },
      { id: "worked-example", heading: "Worked example: a teenager resume with no work experience", paragraphs: [
        "This fictional resume is for a 16-year-old applying for a first job as a restaurant host. He has never been employed. Every line comes from school, volunteering, and neighborhood work, and together they show the three things a restaurant manager needs: he is dependable, comfortable with the public, and available on busy nights.",
      ], exampleLabel: "Fictional teenager resume with no work experience", example: "ETHAN PARK\nColumbus, OH | (614) 555-0167 | ethan.park@example.com\n\nOBJECTIVE\nHigh school sophomore seeking a part-time host position. Available Thursday through Sunday evenings and full-time during summer break.\n\nEDUCATION\nRoosevelt High School, Columbus, OH. Expected graduation: June 2029\nGPA 3.7. Honor roll, fall 2025 and spring 2026.\n\nEXPERIENCE\nVolunteer, Grace Community Food Pantry, Columbus, OH, Sept 2025 – Present\n• Greet visitors at check-in and direct around 60 households each Saturday.\n• Sort donations and pack grocery boxes with a team of six.\n\nBabysitter, three neighborhood families, 2024 – Present\n• Care for children ages 2 to 9 on weekday evenings, including dinner and bedtime.\n• Booked regularly by the same families for two years.\n\nStage Crew, Roosevelt High School Theater, 2025 – Present\n• Set and strike scenery for two productions a year, working to cues during live shows.\n\nSKILLS\nGreeting and helping the public, handling cash at school fundraisers, Google Docs and Sheets, basic Korean, CPR certified (American Red Cross, 2025)." },
      { id: "skills-to-list", heading: "Skills to put on a resume with no experience", paragraphs: [
        "List skills you could demonstrate tomorrow if asked. For most first jobs, the useful ones are practical: handling money, using a computer, speaking another language, or holding a certification. One line with five to eight skills is plenty.",
        "Match the list to the job. A host position values greeting customers and staying calm when it is busy; a stockroom job values lifting, organization, and attention to detail. If a skill is in the posting and you have used it anywhere, including school, name it.",
      ] },
      { id: "what-to-leave-off", heading: "What to leave off", paragraphs: [
        "Leave off anything that fills space without adding evidence. That includes a list of adjectives such as hardworking and motivated, the phrase “references available upon request”, and hobbies with no detail attached. Leave off personal information as well: age, photo, and social media accounts you would not want a manager to read.",
        "If you are under 18, your state may require a work permit. That is handled after an offer, not on the resume.",
      ] },
      { id: "next-steps", heading: "Formatting and next steps", paragraphs: [
        "Use a simple one-column layout with clear headings. The [Student](/templates/student/) and [Clarity](/templates/clarity/) templates both work well for a first resume. Save it as a PDF and ask a teacher, counselor, or parent to proofread it.",
        "For more detail, [how to make a resume for your first job](/tips/us-first-job-resume/) covers file formats and application forms, the [high school student resume guide](/tips/high-school-student-resume/) has more examples, and [how to write a resume for a job](/tips/how-to-write-a-resume/) explains the full process you will use as your experience grows.",
      ] },
    ],
    faqs: [
      { question: "What do I put on a resume if I have never had a job?", answer: "Education, volunteering, school activities, sports, informal work such as babysitting or yard work, and practical skills. Describe each with dates and what you actually did." },
      { question: "How does a 14 or 15 year old write a resume?", answer: "The same way, kept short. Contact information, a two-line objective with availability, school and grade, two or three activities with bullet points, and a few skills. Half to one page is fine." },
      { question: "Should I use an objective on a no-experience resume?", answer: "Yes. Without a work history, the objective tells the employer what job you want and when you can work, which is what they most need to know." },
      { question: "Can I put babysitting on a resume?", answer: "Yes. It shows responsibility and trust. List the ages of the children, how often you work, and how long families have used you." },
      { question: "How long should a resume with no experience be?", answer: "One page, and it does not need to be completely full. A clean two-thirds of a page is better than a page padded with filler." },
      { question: "Do I need a cover letter for a first job?", answer: "Only if the application asks for one. If it does, three short paragraphs are enough: the job you want, why you would be good at it, and when you are available." },
    ],
    takeaway: "No paid work is not the same as no experience. Write down what you have been responsible for, describe it specifically and honestly, and keep it to one clear page.",
  },
  {
    ...scheduledGuideMeta("it-skills-on-a-cv"), title: "IT skills on a CV", category: "Writing your CV",
    relatedSlugs: ["how-to-write-a-cv", "ats-friendly-cv", "skills-based-cv"],
    image: { kind: "template", id: "tech", alt: "Tech CV template showing skills as tags near the top of a single-column layout", caption: "Tech template, fictional sample content." },
    tool: { href: "/resume-skills/", label: "Find skills for your job", text: "Browse common software, tools, and technical skills for your role and add the ones you can back up to your CV." },
    intro: "Listing IT skills on a CV is no longer only for technical jobs. Almost every role now asks for some level of computer skill, and “good IT skills” on its own tells an employer nothing. This guide shows which skills to list for office, customer-facing, and technical roles, how to show your level honestly, and where the section belongs, with CV IT skills examples you can adapt.",
    quickAnswer: "Name the software, not the category: “Excel (pivot tables, VLOOKUP)” instead of “spreadsheets”. Group skills under two or three headings if you have more than six, add a level or a typical task for each important one, and repeat the key tools in your work experience bullet points where you used them.",
    sections: [
      { id: "what-counts", heading: "What counts as an IT skill", paragraphs: [
        "IT skills are the practical things you can do with a computer, software, or a digital system. They range from everyday office tools to specialist technical work, and where you sit on that range decides how much of your CV they should take up.",
        "Read the advert first. If it names specific software, those names should appear on your CV if you have used them. Recruiters search applicant databases by tool name, and a human reader scanning for “Sage” will not stop at “accounts software”.",
      ], table: { caption: "IT skills by type", head: ["Type", "Examples", "Who should list them"], rows: [
        ["Office software", "Word, Excel, PowerPoint, Outlook, Google Workspace, Teams", "Almost everyone"],
        ["Business systems", "Sage, Xero, Salesforce, SAP, Zendesk, EPOS and booking systems", "Admin, finance, sales, retail, customer service"],
        ["Data and reporting", "Excel formulas and pivot tables, Power BI, SQL, Google Analytics", "Analysts, marketers, managers"],
        ["Design and content", "Canva, Adobe Photoshop, InDesign, WordPress, video editing", "Marketing, media, communications"],
        ["Technical", "Programming languages, networking, cloud platforms, cybersecurity, hardware support", "IT and engineering roles"],
      ] } },
      { id: "show-your-level", heading: "How to show your level", paragraphs: [
        "A bare list leaves the reader guessing whether “Excel” means typing into cells or building financial models. Add either a level or a task. Tasks are usually better, because “advanced” means different things to different people.",
        "Be accurate. Employers test IT skills more often than any other: a short Excel exercise at interview is common. Claim the level you could demonstrate under mild pressure.",
      ], bullets: [
        "With a task: “Excel: pivot tables, VLOOKUP, and conditional formatting for weekly sales reports”.",
        "With a level: “Sage 50 (daily user for three years)” or “Python (intermediate)”.",
        "With a qualification: “ECDL Level 2” or “Microsoft Office Specialist: Excel Associate”.",
        "With typing speed, if the job is data entry or audio typing: “65 wpm”.",
      ] },
      { id: "worked-example", heading: "Worked example: CV IT skills for three roles", paragraphs: [
        "These fictional examples show the same section written for an office job, a first job, and a technical role. The office and student versions name everyday tools with a task attached. The technical version groups skills so a recruiter can find a specific technology at a glance.",
      ], exampleLabel: "Fictional CV IT skills examples", example: "Office administrator\nIT skills: Microsoft Excel (pivot tables, VLOOKUP, charts for monthly reports). Word (mail merge, templates). Outlook (managing three shared calendars). Xero (purchase invoices and bank reconciliation). Microsoft Teams and SharePoint. Typing speed 60 wpm.\n\nSchool leaver applying for a customer service apprenticeship\nIT skills: Microsoft Word and PowerPoint (coursework and presentations). Excel (basic formulas and charts, used for a Business Studies project). Google Docs and Sheets. Canva (posters for school events). Confident learning new systems: trained on the till and stock app at a Saturday job in one shift.\n\nIT support technician\nOperating systems: Windows 10 and 11, macOS, basic Linux.\nNetworking: TCP/IP, DNS, DHCP, VPN set-up, Wi-Fi troubleshooting.\nSystems: Microsoft 365 administration, Active Directory, Intune, ServiceNow ticketing.\nHardware: laptop and desktop builds, imaging, printer and peripheral support.\nCertifications: CompTIA A+ (2024), Microsoft 365 Fundamentals (2025)." },
      { id: "where-they-go", heading: "Where IT skills go on a CV", paragraphs: [
        "For most non-technical roles, IT skills are a line or two inside the skills section, after work experience and education. If the list is short, there is no need for a separate heading; “Skills” will do.",
        "For technical roles, the section moves up. A grouped technical skills block directly under the personal statement lets a recruiter confirm the stack before reading your experience. The [Tech template](/templates/tech/) is built around this, showing skills as tags near the top.",
        "Wherever the list sits, it should not be the only place a tool appears. The guide to [CV structure](/tips/cv-structure/) shows the standard order, and [how to write a CV](/tips/how-to-write-a-cv/) covers how the sections fit together.",
      ] },
      { id: "prove-them", heading: "Prove your IT skills in your experience", paragraphs: [
        "A skill in a list is a claim. The same skill inside a bullet point is evidence. For the two or three tools that matter most for the job, make sure they appear in your work experience with what you did and what came of it.",
        "This also helps with applicant tracking systems, which look for keywords throughout the document. The [ATS-friendly CV guide](/tips/ats-friendly-cv/) explains how that works, and the [resume keyword checker](/resume-keyword-checker/) will show which of the advert's tools your CV does not yet mention.",
      ], exampleLabel: "Skill as a claim, then as evidence", example: "In the skills list: Excel (pivot tables, VLOOKUP).\n\nIn work experience: Built a pivot-table report in Excel that combined three branch spreadsheets, cutting the weekly sales summary from two hours to twenty minutes." },
      { id: "mistakes", heading: "Common mistakes", paragraphs: [
        "The most common mistake is vagueness: “computer literate” or “proficient in IT” with nothing behind it. The second is the opposite, an exhaustive list that includes every program you have ever opened. Six to ten well-chosen items beat thirty.",
        "Avoid skill bars and star ratings. They look precise but mean nothing, because no one knows what four stars out of five in Word represents, and application systems cannot read them at all. Also drop anything out of date, such as software your industry stopped using years ago, unless the advert asks for it.",
      ], bullets: ["Do not list email and web browsing as skills for an office job; they are assumed.", "Do not claim a level you could not show in a ten-minute test.", "Do not bury the one tool the advert names in the middle of a long list; put it first."] },
      { id: "improve-them", heading: "If your IT skills are thin", paragraphs: [
        "Gaps here are quick to close compared with most. Free courses from Microsoft Learn, Google, and the Open University cover the common office tools, and many take only a few hours. Add a course once you have finished it, with the date, and use the skill in a small real task so that you have something to say about it at interview.",
        "For a different way of presenting what you can do, especially if your skills are stronger than your job titles suggest, see the [skills-based CV guide](/tips/skills-based-cv/).",
      ] },
    ],
    faqs: [
      { question: "What IT skills should I put on my CV?", answer: "The ones the job advert names that you have genuinely used, then the everyday tools for your type of work. For office roles that usually means Microsoft 365 or Google Workspace plus any business system such as Sage, Xero, or Salesforce." },
      { question: "How do I describe basic IT skills?", answer: "Name the programs and a typical task: “Word and Outlook for letters and email, Excel for simple tables and totals”. That is more convincing than “basic IT skills” and still honest." },
      { question: "Should I list Microsoft Office on my CV?", answer: "Yes, but be specific about which programs and what you do with them. “Microsoft Office” alone is too common to stand out; “Excel: pivot tables and VLOOKUP” is useful." },
      { question: "Where do IT skills go on a CV?", answer: "In the skills section after experience and education for most jobs. For technical roles, put a grouped technical skills section near the top, under the personal statement." },
      { question: "How many IT skills should I list?", answer: "Six to ten for most roles. Technical CVs can list more if they are grouped under headings such as languages, systems, and tools." },
    ],
    takeaway: "Name the software, show your level with a task, and back up the important tools in your experience. Specific and honest beats long and vague.",
  },
  {
    ...scheduledGuideMeta("skills-based-cv"), title: "Skills-based CV", category: "Writing your CV",
    relatedSlugs: ["cv-structure", "how-to-write-a-cv", "career-change-resume-summary"],
    image: { kind: "template", id: "modern", alt: "Modern CV template with a main column for experience and a side column for skills", caption: "Modern template, fictional sample content." },
    tool: { href: "/editor/", label: "Build a skills-based CV", text: "In the free CV builder, rename and reorder sections to put your skills first, then download a PDF or Word file." },
    intro: "A skills-based CV organises your evidence under skill headings instead of job by job, so a reader sees what you can do before they see where you did it. It is also called a functional CV. It can rescue an application when your job titles do not match the role, but it carries real risks, so this guide covers when to use one, a full skill-based CV example, and a safer alternative.",
    quickAnswer: "Use a skills-based CV if you are changing career, returning after a long gap, or have a patchwork of short roles. Lead with three or four skill sections, each with evidence, and keep a brief dated work history below. In most other cases, a chronological CV with a short key skills section near the top is the better choice.",
    sections: [
      { id: "what-it-is", heading: "What is a skills-based CV?", paragraphs: [
        "On a standard chronological CV, each job has its own bullet points. On a skills-based CV, those bullet points are lifted out and regrouped under headings such as “Project coordination” or “Customer service”. The work history remains, but as a short list of titles, employers, and dates.",
        "The effect is to change what the reader notices first. Instead of “this person is a teacher”, they see “this person can plan, train, and report”, which is the point if you are applying for something other than teaching.",
      ], table: { caption: "Chronological and skills-based CVs compared", head: ["", "Chronological", "Skills-based"], rows: [
        ["Organised by", "Jobs, newest first", "Skills, most relevant first"],
        ["Best for", "Steady progression in one field", "Career change, gaps, varied or freelance work"],
        ["Work history", "Detailed, with bullets per job", "Brief list of titles and dates"],
        ["Recruiter familiarity", "High; the expected format", "Lower; some are wary of it"],
        ["Application systems", "Parsed reliably", "May misfile evidence not attached to a job"],
      ] } },
      { id: "when-to-use", heading: "When a skills-based CV is the right choice", paragraphs: [
        "The format earns its place when a chronological CV would actively mislead. If the first thing a reader sees is a job title from another field, or a three-year gap, they may stop before reaching the evidence that you can do the job.",
      ], bullets: [
        "Career changers whose relevant experience is spread across unrelated jobs, volunteering, and study.",
        "People returning to work after caring, illness, or travel, where recent dates are the weakest part of the page.",
        "Those with many short contracts, agency placements, or freelance projects that would make a long, repetitive list.",
        "School leavers and graduates with skills from study and activities but little employment.",
        "Armed forces leavers translating military roles into civilian terms.",
      ] },
      { id: "risks", heading: "The risks, and a safer alternative", paragraphs: [
        "Recruiters know that a skills-based CV can be used to hide things, and some distrust it for that reason. They also find it harder to judge: a claim under a skill heading has no date or employer attached, so they cannot tell whether you did it last month or ten years ago.",
        "Applicant tracking systems add a second problem. Many are built to read job-by-job entries and may not connect free-standing skill sections with your work history. The [ATS-friendly CV guide](/tips/ats-friendly-cv/) explains how parsing works.",
        "The safer alternative is the combination CV. Keep the chronological work history with its bullet points, and add a “Key skills” or “Relevant experience” section of three or four evidenced points directly under your personal statement. You get the reframing without losing the dates. For most career changers, this is the version to try first; the [CV structure guide](/tips/cv-structure/) shows it worked through.",
      ] },
      { id: "how-to-write", heading: "How to write each skill section", paragraphs: [
        "Choose three or four skills, taken from the job advert, that you can evidence well. Use the advert's wording for the headings. Under each, write two to four bullet points drawn from any part of your life: paid work, volunteering, study, or projects.",
        "The rule that makes the format credible is to anchor every point. Say where and when in a few words, so the reader can connect the claim to your history: “Trained 14 new volunteers at Hope Hospice (2024)” instead of “Experienced in training others”.",
        "Keep a personal statement at the top that names the role you are moving towards; the guide to [writing a CV personal statement](/tips/write-a-clear-profile/) and the [career change summary guide](/tips/career-change-resume-summary/) both have examples. Then list your work history with titles, employers, and month-and-year dates. Do not leave dates out. Their absence is the thing recruiters notice first.",
      ] },
      { id: "worked-example", heading: "Worked example: a skill-based CV", paragraphs: [
        "This fictional CV belongs to Hannah, who spent six years as a restaurant manager, took two years out to care for a parent, and is applying for an office-based events coordinator role. A chronological CV would open with a hospitality job that ended in 2024. This version opens with what the events role needs.",
      ], exampleLabel: "Fictional skill-based CV example", example: "Hannah Reid\nBristol | 07700 900789 | hannah.reid@example.com\n\nPersonal statement\nFormer restaurant manager moving into events coordination. Six years of planning private functions for up to 120 guests, managing suppliers, and leading a team of 18. Completed the CIM Level 3 Certificate in Event Planning in 2026 and am looking for an events coordinator role with a venue or agency.\n\nEvent planning and delivery\n• Planned and ran around 40 private functions a year at The Harbour Kitchen (2018 – 2024), from first enquiry to final invoice.\n• Coordinated a 120-guest charity dinner that raised £14,000 for a local hospice (2023).\n• Organised a two-day community food festival stall as a volunteer, including permits and staffing (2025).\n\nSupplier and budget management\n• Negotiated contracts with 12 food, drink, and linen suppliers, reducing costs by 8% in 2022.\n• Managed function budgets of £2,000 to £15,000 and reported margins to the owners monthly.\n\nTeam leadership\n• Recruited, trained, and scheduled a front-of-house team of 18 at The Harbour Kitchen.\n• Briefed staff before every event and ran a short review afterwards; repeat bookings rose by a fifth over three years.\n\nWork history\nCareer break: full-time carer for a parent, June 2024 – May 2026\nRestaurant Manager, The Harbour Kitchen, Bristol, March 2018 – June 2024\nAssistant Manager, Castle Street Bistro, Bath, Sept 2015 – March 2018\n\nEducation and training\nCIM Level 3 Certificate in Event Planning, 2026\nBA (Hons) Hospitality Management, 2:1, Bath Spa University, 2015\n\nIT skills\nMicrosoft Excel and Outlook, ResDiary booking system, Canva, Eventbrite." },
      { id: "layout", heading: "Layout and length", paragraphs: [
        "Keep to two A4 pages, and make the skill sections fill no more than the first. Use the same heading style for each skill as for “Work history” and “Education” so the structure is obvious. A single-column template is the safest; in Folio's editor you can rename the additional section and reorder sections to build this layout in any of the [free CV templates](/templates/).",
        "Finally, be ready to explain your choice. If an interviewer asks about your work history, walk through it plainly. The format should make your case clearer, not make your past harder to find. For the full process of writing any CV, see [how to write a CV](/tips/how-to-write-a-cv/).",
      ] },
    ],
    faqs: [
      { question: "What is a skills-based CV?", answer: "A CV that groups your evidence under skill headings, such as project management or customer service, instead of under each job. A short dated work history follows. It is also called a functional CV." },
      { question: "Who should use a skills-based CV?", answer: "Career changers, people returning after a long gap, and those with varied or short-term work. If your job titles already point towards the role you want, a chronological CV is the better choice." },
      { question: "Do employers like skills-based CVs?", answer: "Opinion is mixed. Some recruiters find them harder to assess and suspect they hide gaps. Anchoring each point with a place and a year, and keeping a dated work history, answers most of that concern." },
      { question: "Is a skills-based CV ATS-friendly?", answer: "Less so than a chronological one. Some systems expect evidence to sit under a job entry. If you are applying through a large employer's portal, a combination CV with a key skills section above a normal work history is safer." },
      { question: "How many skills should a skills-based CV have?", answer: "Three or four sections, each with two to four evidenced bullet points. More than that and it starts to read as a list of claims." },
    ],
    takeaway: "A skills-based CV puts what you can do ahead of where you did it. Use it when your job titles would mislead, anchor every claim with a place and a date, and consider the combination format first.",
  },
  {
    ...scheduledGuideMeta("personal-statement-word-count"), title: "Personal statement word count", category: "Profile & positioning",
    relatedSlugs: ["write-a-clear-profile", "cv-summary-examples", "keep-it-focused"],
    image: { kind: "example", id: "teacher", alt: "Teacher CV example with a short personal statement of about 60 words beneath the name", caption: "A fictional UK teacher CV from our CV examples." },
    tool: { href: "/resume-summary-builder/", label: "Draft a statement at the right length", text: "The free summary builder turns your details into three short drafts you can edit to fit the word count for your application." },
    intro: "The right personal statement word count depends on which kind of personal statement you are writing, because the phrase covers three different documents. On a CV it is 50 to 100 words. For a UCAS university application the limit is 4,000 characters, around 600 words. For a job application form it is whatever the employer sets, often 500 to 1,000 words. This guide covers each, with a worked example of cutting a CV statement in half.",
    quickAnswer: "CV personal statement: 50 to 100 words, or three to five lines. UCAS personal statement: 4,000 characters including spaces across three questions, with at least 350 characters per answer. Job application supporting statement: follow the stated limit; if none is given, aim for one to two pages of A4.",
    sections: [
      { id: "at-a-glance", heading: "Personal statement word counts at a glance", paragraphs: [
        "Check which document you are being asked for before you start writing. The three have different readers and very different lengths.",
      ], table: { caption: "Word counts by type of personal statement", head: ["Type", "Length", "Who reads it"], rows: [
        ["CV personal statement", "50–100 words (3–5 lines)", "Recruiter or hiring manager, in seconds"],
        ["UCAS personal statement", "4,000 characters including spaces (roughly 550–650 words), minimum 350 characters per question", "University admissions tutors"],
        ["Job application supporting statement", "Employer's limit; commonly 500–1,000 words or two sides of A4", "Shortlisting panel, scoring against criteria"],
        ["Postgraduate personal statement", "University's limit; commonly 500–800 words or one side of A4", "Course admissions staff"],
      ] } },
      { id: "cv-word-count", heading: "Word count for a CV personal statement", paragraphs: [
        "On a CV, aim for 50 to 100 words. That is three to five lines of text on an A4 page, or three sentences. Fewer than 40 words and it usually says nothing specific; more than 100 and it starts repeating the experience section beneath it.",
        "The limit is not arbitrary. A recruiter gives a CV well under a minute on first pass, and the statement is the one paragraph likely to be read in full. Every extra line reduces the chance that they reach your most recent job.",
        "Graduates and career changers sometimes need the upper end of the range, to explain a direction their job titles do not show. Experienced applicants staying in the same field can often do it in 50 to 60 words. See [how to write a CV personal statement](/tips/write-a-clear-profile/) for the structure and the [CV summary examples](/tips/cv-summary-examples/) for ten statements at the right length.",
      ] },
      { id: "worked-example", heading: "Worked example: cutting a statement from 140 words to 70", paragraphs: [
        "This fictional first draft, for a marketing assistant, is typical. Nothing in it is untrue, but it takes 140 words to say what 70 can. The cuts are the same ones most statements need: opening pleasantries, adjectives without evidence, facts that the CV shows elsewhere, and long ways of saying short things.",
        "After the cut, every sentence carries a fact the reader can check: the role and setting, a result with a number, the tools, and the goal.",
      ], exampleLabel: "Fictional before and after", example: "Before (140 words)\nI am a highly motivated, enthusiastic and hardworking marketing professional with excellent communication skills and a real passion for all things digital. I have gained over two years of valuable experience working in a busy and fast-paced marketing team at a well-known regional retailer, where I have been responsible for a wide range of different tasks including helping to manage the company's various social media channels and assisting with the creation of the weekly email newsletter that is sent out to customers. During my time there I was able to help increase the number of people opening our emails. I am proficient in a number of tools including Mailchimp, Canva and Google Analytics. I am now looking for a new and exciting opportunity where I can continue to develop my skills and progress my career in marketing.\n\nAfter (70 words)\nMarketing assistant with two years' experience in a regional retailer's five-person marketing team. Write and schedule the weekly customer email in Mailchimp, raising the open rate from 18% to 26% in a year, and manage Instagram and Facebook content using Canva. Confident reporting campaign results in Google Analytics. Looking for a marketing executive role with more responsibility for email strategy." },
      { id: "how-to-cut", heading: "How to cut words without losing meaning", paragraphs: [
        "Work through these in order. Most statements reach the right length after the first three.",
      ], bullets: [
        "Delete the opening “I am a” and start with your job title.",
        "Remove adjectives you cannot prove: motivated, enthusiastic, passionate, hardworking.",
        "Replace “responsible for” and “helping to” with the verb: manage, write, run.",
        "Swap a vague claim for a number, which is usually shorter as well as stronger.",
        "Cut anything the CV shows in the section directly below, such as your employer's name or your degree.",
        "Reduce the closing sentence to the role you want. “Looking for a marketing executive role” is enough.",
      ] },
      { id: "ucas", heading: "UCAS personal statement word count", paragraphs: [
        "UCAS sets its limit in characters, not words. For applications for 2026 entry onwards, the personal statement is split into three questions: why you want to study the course, how your qualifications and studies have prepared you, and what else you have done to prepare outside education. The three answers share a total of 4,000 characters including spaces, and each answer must be at least 350 characters.",
        "In words, 4,000 characters is usually between 550 and 650, depending on your vocabulary. Draft in a word processor with the character count visible, and check the count again in the UCAS form itself, because it can differ slightly from your software's figure.",
        "This is a different document from a CV statement in every way that matters: it is written in the first person, in full paragraphs, and it is about your interest in a subject. Do not paste one into the other.",
      ] },
      { id: "job-applications", heading: "Supporting statements on job application forms", paragraphs: [
        "Many UK employers, especially in the NHS, local government, education, and charities, ask for a supporting statement, sometimes labelled “personal statement”, on the application form. Its purpose is to show how you meet each point in the person specification, and it is scored.",
        "Follow the stated limit exactly; online forms often cut off anything beyond it. Where no limit is given, 500 to 1,000 words, or up to two sides of A4, is the usual range. Use the essential criteria as subheadings or address them in order, giving a specific example for each. A statement that covers every criterion in 700 words will score higher than an eloquent one that misses two.",
        "The guide to the [UK CV format](/tips/uk-cv-format/) has more on application forms, and the [teacher personal statement guide](/tips/teacher-cv-personal-statement/) shows the difference between a CV profile and a school supporting statement.",
      ] },
      { id: "too-short", heading: "What if your statement is too short?", paragraphs: [
        "On a CV, short is rarely a problem. A 45-word statement with a real result in it beats a 90-word one without. If yours feels thin, do not pad it with adjectives; add one fact: a number, a named tool, a qualification, or the setting you work in.",
        "For UCAS and supporting statements, falling well short of the limit suggests missing evidence. Go back to the question or the person specification and check that you have given an example for every part. The wider guide on [how to write a CV](/tips/how-to-write-a-cv/) will help you find evidence you may have overlooked, and [how long a CV should be](/tips/keep-it-focused/) covers length for the whole document.",
      ] },
    ],
    faqs: [
      { question: "How many words should a personal statement be on a CV?", answer: "Between 50 and 100 words, which is three to five lines on the page. Experienced applicants staying in their field can often use 50 to 60." },
      { question: "How many words is 4,000 characters?", answer: "Roughly 550 to 650 words including spaces, depending on word length. UCAS counts characters and spaces, so check the count in the form itself." },
      { question: "Is 150 words too long for a CV personal statement?", answer: "Yes. At 150 words it will run to seven or eight lines and repeat what your experience section says. Cut unproven adjectives and anything shown elsewhere on the CV." },
      { question: "Does the personal statement count towards the two-page CV limit?", answer: "Yes. It is part of the CV. That is one more reason to keep it to five lines at most." },
      { question: "How long should a personal statement be for a job application form?", answer: "Whatever limit the employer sets. If none is given, aim for 500 to 1,000 words and make sure every essential criterion in the person specification is covered with an example." },
      { question: "Can a CV personal statement be one sentence?", answer: "It can, if the sentence is specific, but two or three usually work better: one for what you are, one for your evidence, and one for what you want." },
    ],
    takeaway: "Match the length to the document: 50 to 100 words on a CV, 4,000 characters for UCAS, and the employer's limit on an application form. In every case, cut claims and keep evidence.",
  },
];

/** Every scheduled post, in go-live order. */
export const scheduledGuides: Guide[] = [...scheduledUkGuides, ...moreScheduledGuides].sort((a, b) => (a.published ?? "").localeCompare(b.published ?? ""));
