import { ToolPage } from "@/components/tool-page";
import { ObjectiveGenerator } from "@/components/statement-builder";
import { pageMetadata } from "@/lib/seo";
import { tool } from "@/lib/tools";

const page = tool("/resume-objective-generator/");
export const metadata = pageMetadata({ title: page.title, description: page.description, path: page.path, image: "/social/tools/resume-objective-generator.png" });

export default function ObjectiveGeneratorPage() {
  return <ToolPage path={page.path} heading="Resume objective generator for students and first jobs"
    intro="This free resume objective generator writes a short, specific career objective for an internship, your first job, a career change, or a return to work. Combine your details with clear sentence patterns, then edit the result and add it to your CV. No sign-up, and nothing leaves your browser."
    points={["Four career situations", "Three editable drafts", "No AI or sign-up", "Adds to your CV in one click"]}
    featureList={["Objective drafts for internships, first jobs, career changes, and returning to work", "Three sentence structures", "Editable drafts with word counts", "Copy to clipboard", "Add to the CV in Folio’s editor"]}
    guide={[
      { id: "how-to-use", heading: "How to use the objective generator", paragraphs: ["The three drafts update as you type, so you can watch each detail change the wording. Keep the job advert open while you fill in the fields."], steps: [
        "Choose the situation that fits: student or internship, graduate or first job, career change, or returning to work. It sets the default wording for your background and skills.",
        "Enter the role you want, then the company or industry if you know it. Naming the employer makes the objective read as written for them.",
        "Describe your background in one phrase, such as “Second-year Economics student” or “Retail manager with eight years of team leadership”.",
        "List two or three skills the advert asks for and you can back up, separated by commas.",
        "Add what you hope to learn or contribute, and your availability if it matters, for example for an internship.",
        "Compare the three drafts, edit the one you like best, then copy it or select Use as my CV profile to add it to your CV.",
      ] },
      { id: "worked-example", heading: "Worked example: a graduate’s first marketing role", paragraphs: [
        "A recent graduate is applying for a junior marketing assistant job at a travel company. These are the details they entered with Graduate or first job selected, and the Background first draft the generator produced.",
        "The draft is accurate but general in one place: “developed through study and work experience” is the generator’s default wording. In the edited version, the graduate replaced it with where each skill really came from, which is the detail an employer remembers.",
      ], example: { label: "Input → output (fictional)", text: "Role: junior marketing assistant role. Company: Harbourline Travel. Background: Recent English graduate. Skills: copywriting, social media scheduling, customer service. Goal: help plan seasonal email campaigns. Availability: available from September 2027.\n\nGenerated: Recent English graduate seeking a junior marketing assistant role at Harbourline Travel. Offers copywriting, social media scheduling, and customer service, developed through study and work experience. Keen to help plan seasonal email campaigns. Available from September 2027.\n\nAfter editing: Recent English graduate seeking a junior marketing assistant role at Harbourline Travel. Offers copywriting and social media scheduling from two years on the student newspaper, and customer service from a part-time hotel job. Keen to help plan seasonal email campaigns. Available from September 2027." } },
      { id: "objective-or-summary", heading: "Resume objective or summary?", paragraphs: [
        "A resume objective is a short statement at the top of your CV about the role you want and what you bring to it. A summary does a similar job but leads with experience you already have.",
        "Objectives have fallen out of fashion for experienced candidates, whose summary can point to a track record. They remain useful when your direction needs explaining: a first job, an internship, a new field, or a return after a break. If you have relevant experience, the [resume summary builder](/resume-summary-builder/) is usually the better choice.",
      ] },
      { id: "when-to-use", heading: "When an objective helps", paragraphs: ["Use an objective when the reader would otherwise have to guess why you are applying."], bullets: [
        "Students applying for internships, placements, or part-time roles.",
        "Graduates and school leavers looking for a first full-time job.",
        "Career changers whose recent job title belongs to another field.",
        "People returning to work after a career break.",
      ] },
      { id: "objective-examples", heading: "Resume objective examples", paragraphs: ["Fictional examples for each situation. Name a real role and company when you write yours."], example: { label: "Illustrative examples", text: "Internship: Second-year Economics student seeking a summer internship in finance at Northbridge Bank. Offers Excel, financial modelling, and teamwork, developed through coursework and projects. Available from June 2027.\n\nFirst job: Recent Biology graduate seeking a laboratory technician role. Brings lab safety training, sample preparation, and careful record keeping from a final-year research project.\n\nCareer change: Retail manager with eight years of team leadership seeking an HR assistant role. Particularly interested in the chance to support recruitment and onboarding.\n\nReturning to work: Registered nurse returning after a three-year career break, seeking a staff nurse role on a medical ward. Recently completed a return to practice programme." } },
      { id: "who-its-for", heading: "Who the objective generator is for", paragraphs: [
        "It is built for applications where your direction is the first question a reader has: a student applying for a placement, a graduate with no full-time job yet, someone moving from retail into HR, or a parent returning after a few years at home.",
        "In the UK, the same few lines are usually called a personal statement or profile. The [CV personal statement guide](/tips/write-a-clear-profile/) shows longer examples, and the [resume summary generator](/resume-summary-builder/) suits you better once you have experience in the field.",
      ] },
      { id: "write-a-good-objective", heading: "How to write a good objective", paragraphs: ["Keep it to two or three sentences, and make every one specific."], bullets: [
        "Name the role, and the company or industry if you can.",
        "Say what you offer before what you want to gain.",
        "Avoid phrases such as “seeking a challenging position in a dynamic company”.",
        "Mention availability only when it matters, for example for internships.",
        "Pair it with an education-first layout if you are a student. See the [CV maker for students](/cv-maker-for-students/).",
      ] },
      { id: "mistakes", heading: "Mistakes to avoid", paragraphs: ["An objective is short, so each weak phrase stands out. Check yours for these before you send it."], bullets: [
        "Writing only about what you want. Lead with what you offer, then the role, then what you hope to learn.",
        "Sending the same objective everywhere. Change the role and the employer for each application.",
        "Listing skills you cannot back up. Every skill in the objective should appear again in your experience, projects, or education.",
        "Going past 60 words. If it reads like a paragraph, cut the sentence that repeats your skills list.",
        "Keeping an objective once you have relevant experience. At that point a summary that leads with results works better.",
      ] },
    ]}
    faqs={[
      { question: "Are resume objectives outdated?", answer: "For experienced candidates, a summary usually works better. For students, graduates, career changers, and people returning to work, a short and specific objective is still useful." },
      { question: "How long should a resume objective be?", answer: "Two or three sentences, around 30 to 60 words." },
      { question: "Where does the objective go on a resume?", answer: "At the top, directly under your name and contact details, in place of a summary." },
      { question: "Is a resume objective the same as a personal statement?", answer: "Close. A UK personal statement or profile does the same job at the top of a CV and is usually three or four lines. An objective puts more weight on the role you want, which is why it suits students, graduates, and career changers." },
      { question: "Do I still need a cover letter if I have an objective?", answer: "Yes, if the employer asks for one. The objective introduces you in two or three sentences; the [cover letter](/cover-letter-maker/) explains in a few paragraphs why you want this particular job and what you would bring to it." },
      { question: "Does the objective generator use AI?", answer: "No. It fits your details into predefined sentence patterns in your browser. Nothing is sent anywhere, and you can edit every draft." },
    ]}>
    <ObjectiveGenerator />
  </ToolPage>;
}
