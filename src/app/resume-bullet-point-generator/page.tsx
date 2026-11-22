import { BulletPointBuilder } from "@/components/bullet-point-builder";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { tool } from "@/lib/tools";

const page = tool("/resume-bullet-point-generator/");
export const metadata = pageMetadata({ title: page.title, description: page.description, path: page.path, image: "/social/tools/resume-bullet-point-generator.png" });

export default function BulletPointGeneratorPage() {
  return <ToolPage path={page.path} heading="Free resume bullet point generator"
    intro="This free resume bullet point generator builds a clear CV bullet point from an action, a task, and an optional result. It uses only the facts you enter, with a fixed sentence pattern you can edit before copying. It runs in your browser without AI or sign-up."
    points={["Your facts, your words", "Editable result", "No sign-up or payment", "Nothing uploaded"]}
    featureList={["Action-led bullet point from your own details", "Optional context and results", "Editable output", "Copy to clipboard", "Works for jobs, projects, and volunteering"]}
    guide={[
      { id: "how-to-use", heading: "How to use the bullet point generator", paragraphs: ["Each bullet takes about a minute. Have the job advert open, so you can choose the experience that matches what the employer asked for."], steps: [
        "Type one action verb, such as Resolved, Organised, or Built. Use past tense for a finished job and present tense for the one you are in now.",
        "Describe the task in a few words: what you did, not your job title.",
        "Add context if it helps the reader picture the work: the setting, the tool, how often, or how many people.",
        "Add a result or purpose only if it is true and you could explain it in an interview. Leave it blank otherwise; the tool never invents one.",
        "Select Build my bullet point, then edit the sentence in the box: fix the grammar, cut repeated words, and check every fact.",
        "Copy the line into the matching entry in your CV, or open the [free CV builder](/editor/) and paste it under the right job.",
      ] },
      { id: "worked-example", heading: "Worked example: from notes to a finished bullet", paragraphs: [
        "A contact-centre advisor wants a bullet for their current job. Their notes say “answered loads of billing calls, good feedback”. Split into the four fields, the same facts become something a hiring manager can picture.",
        "The generator joins the fields in a fixed order: action, task, context, then the result after a semicolon. The draft is a starting point. Here, the advisor removed “around” because their call log gives the exact daily average, and kept the rest.",
      ], example: { label: "Input → output (fictional)", text: "Action verb: Resolved. Task or contribution: billing queries by phone and live chat. Context or scale: for around 50 customers a day. Result or purpose: kept a satisfaction rating of 4.6 out of 5.\n\nGenerated: Resolved billing queries by phone and live chat for around 50 customers a day; kept a satisfaction rating of 4.6 out of 5.\n\nAfter editing: Resolved billing queries by phone and live chat for 50 customers a day; kept a satisfaction rating of 4.6 out of 5." } },
      { id: "examples-by-job", heading: "CV bullet point examples by job", paragraphs: [
        "Three common first jobs, with lines built the same way: action, task, context, then a result where there is one. They are fictional models; swap in your own facts and figures. Each job also has a complete CV example: [retail assistant](/cv-examples/retail-assistant/), [care assistant](/cv-examples/care-assistant/), and [warehouse operative](/cv-examples/warehouse-operative/).",
      ], bullets: [
        "Retail: Greeted and served customers on the fitting-room desk during weekend shifts; kept queues under five minutes at peak times.",
        "Retail: Counted and recorded weekly deliveries against the order sheet; flagged missing items to the supervisor the same day.",
        "Care: Supported six residents with washing, dressing, and meals on early shifts, following each person’s care plan.",
        "Care: Recorded fluid intake and changes in mood on the electronic care system, so the evening team had an accurate handover.",
        "Warehouse: Picked and packed grocery orders with a handheld scanner for a 4 a.m. dispatch deadline; met the target on every shift in peak season.",
        "Warehouse: Carried out daily pre-use checks on a pallet truck and reported two faults before they caused a stoppage.",
      ] },
      { id: "how-to-write", heading: "How to write a resume bullet point", paragraphs: ["Start with a direct action verb, explain the task, then add context or a result when you have one. A specific description helps a reader understand your contribution. You do not need a numerical achievement for every line.", "The builder combines those parts in a fixed order. It does not rewrite your language or verify claims. Read the sentence aloud, remove repetition, and adjust the punctuation before using it."], example: { label: "Fictional project example", text: "Built a course booking page in React for a university group project; added keyboard navigation and tested the form on mobile." } },
      { id: "action-verbs", heading: "Choose an action verb that fits the work", paragraphs: ["Use a verb that describes what you actually did. Choose present tense for an ongoing responsibility and past tense for a completed task. The builder keeps the tense you enter. The [action verbs guide](/tips/resume-action-verbs-and-bullet-points/) has longer lists by type of work."], bullets: ["Built, tested, fixed, or documented for technical work.", "Assisted, resolved, explained, or scheduled for service work.", "Organised, coordinated, recorded, or prepared for administration and activities.", "Researched, compared, presented, or analysed for coursework and projects."] },
      { id: "who-its-for", heading: "Who the generator is for", paragraphs: ["It suits anyone who knows what they did but struggles to say it in one line. That includes students describing a first part-time job, people returning to work after a break, and experienced applicants turning a list of duties into evidence.", "If you would rather have suggested wording, the editor has an optional AI rewrite on each work experience entry; the [guide to improving bullet points with AI](/tips/improve-cv-bullet-points-with-ai/) shows what to keep and what to remove from its suggestions. This page stays fixed-pattern only, so nothing you type here leaves your browser."] },
      { id: "no-experience", heading: "Bullet points when you have no work experience", paragraphs: ["Use coursework, a personal project, volunteering, caring responsibilities, or a club activity if it shows a skill relevant to the role. Describe your own part of a group effort, the tools you used, or how regularly you contributed.", "Start your [CV with no experience](/cv-with-no-experience/) with the strongest evidence you have. The [first CV guide](/tips/your-first-cv/) and [student CV example](/cv-examples/student/) show how to put these experiences into a complete application."] },
      { id: "mistakes", heading: "Mistakes to avoid", paragraphs: ["Most weak bullets fail in one of a few predictable ways. Check each line against this list before you copy it."], bullets: [
        "Starting with “Responsible for”. It describes a duty, not what you did; replace it with the verb for the action itself.",
        "Making up a number. A percentage you cannot explain in an interview does more harm than leaving the result out.",
        "Repeating the same verb in every line. Vary it across a role, so the reader sees a range of work.",
        "Packing two achievements into one bullet. Split them, so each can be read in a single glance.",
        "Mixing tenses within the same job. Keep the current role in the present and earlier roles in the past.",
      ] },
      { id: "tailor-your-bullets", heading: "Tailor the line to the job", paragraphs: ["Choose examples that show the skills requested in the advert. Use the [resume keyword checker](/resume-keyword-checker/) to compare wording, then include relevant terms only where your experience supports them.", "For more examples, read [how to describe work experience](/tips/describe-your-experience/) or browse the [CV examples by job](/cv-examples/). Each bullet should add a useful detail instead of repeating your profile or skills list."] },
    ]}
    faqs={[
      { question: "Is this resume bullet point generator free?", answer: "Yes. Build, edit, and copy bullet points without an account, payment, or subscription." },
      { question: "Does this tool use AI?", answer: "No. It joins your action, task, context, and result using a fixed sentence pattern in your browser. It does not infer achievements, change tense, or send your details to an AI service." },
      { question: "Do I need numbers in every bullet?", answer: "No. Use real numbers when they help explain scale or results. A clear description of your contribution is useful on its own; never invent a percentage or outcome." },
      { question: "How many bullet points should each job have?", answer: "Three to five for your current or most relevant role, and one to three for older or less relevant ones. If a role has more, keep the lines that match the job you are applying for." },
      { question: "Should resume bullet points end with a full stop?", answer: "Either style is fine, as long as you use it throughout. The generator adds a full stop; delete it in the edit box if the rest of your CV leaves bullets unpunctuated." },
      { question: "Can I use it for projects or volunteering?", answer: "Yes. Enter your own contribution and any relevant tools, frequency, or outcome. Copy the result into the project, education, volunteering, or experience section that fits." },
    ]}>
    <BulletPointBuilder />
  </ToolPage>;
}
