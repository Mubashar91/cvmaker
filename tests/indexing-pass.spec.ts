import { test, expect } from "@playwright/test";

// Every changed page at 360px: HTTP 200, no horizontal scroll, no console errors or page errors.
const pages = ["/", "/templates/", "/templates/category/modern/", "/templates/category/professional/", "/templates/category/with-photo/",
  "/templates/gazette/", "/cv-examples/nurse/", "/cv-examples/teacher/", "/cv-examples/retail-assistant/", "/cv-examples/data-analyst/",
  "/resume-bullet-point-generator/", "/resume-objective-generator/", "/ai-cv-job-match/", "/resume-keyword-checker/", "/resume-summary-builder/",
  "/cover-letter-maker/", "/cv-with-no-experience/", "/about/", "/privacy/", "/tools/", "/editor/"];

for (const path of pages) test(`360px ${path}`, async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error" && !/googlesyndication|adtrafficquality|doubleclick|_vercel\/insights|Failed to load resource/.test(message.text())) errors.push(message.text()); });
  await page.setViewportSize({ width: 360, height: 780 });
  const response = await page.goto(path, { waitUntil: "load" });
  expect(response?.status()).toBe(200);
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} overflows`).toBeLessThanOrEqual(360);
  expect(errors, `${path} errors`).toEqual([]);
});

test("404 returns a real 404 with helpful links", async ({ page }) => {
  const response = await page.goto("/no-such-page/");
  expect(response?.status()).toBe(404);
  for (const href of ["/editor/", "/templates/", "/cv-examples/", "/tools/", "/tips/"]) await expect(page.locator(`.not-found-links a[href="${href}"]`)).toHaveCount(1);
});

test("example page shows the full CV as text and its FAQ", async ({ page }) => {
  await page.goto("/cv-examples/nurse/");
  const doc = page.locator("#full-example .sample-document");
  await expect(doc).toContainText("Priya Shah");
  await expect(doc).toContainText("Staff Nurse, Acute Medical Unit");
  await expect(page.locator("#full-example")).toContainText("Why this nurse CV works");
  await expect(page.locator("#faq details")).toHaveCount(3);
});

test("bullet builder still builds the line shown in the worked example", async ({ page }) => {
  await page.goto("/resume-bullet-point-generator/");
  await page.getByLabel("Action verb").fill("Resolved");
  await page.getByLabel("Task or contribution").fill("billing queries by phone and live chat");
  await page.getByLabel("Context or scale (optional)").fill("for around 50 customers a day");
  await page.getByLabel("Result or purpose (optional)").fill("kept a satisfaction rating of 4.6 out of 5");
  await page.getByRole("button", { name: "Build my bullet point" }).click();
  await expect(page.getByLabel("Your bullet point, editable")).toHaveValue("Resolved billing queries by phone and live chat for around 50 customers a day; kept a satisfaction rating of 4.6 out of 5.");
});

test("objective generator produces the worked example's background-first draft", async ({ page }) => {
  await page.goto("/resume-objective-generator/");
  await page.getByText("Graduate or first job", { exact: true }).click();
  await page.getByLabel("The role you want").fill("junior marketing assistant role");
  await page.getByLabel("Company or industry (optional)").fill("Harbourline Travel");
  await page.getByLabel("Your background").fill("Recent English graduate");
  await page.getByLabel("Two or three skills you offer").fill("copywriting, social media scheduling, customer service");
  await page.getByLabel("What you hope to learn or contribute (optional)").fill("help plan seasonal email campaigns");
  await page.getByLabel("Availability (optional)").fill("available from September 2027");
  await expect(page.locator("textarea").first()).toHaveValue("Recent English graduate seeking a junior marketing assistant role at Harbourline Travel. Offers copywriting, social media scheduling, and customer service, developed through study and work experience. Keen to help plan seasonal email campaigns. Available from September 2027.");
});
