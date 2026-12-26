import { test, expect } from "@playwright/test";

for (const [width, height] of [[1360, 850], [820, 1180], [390, 844], [320, 690]]) {
  test("navigation, projects and preference at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.locator(".hero h1")).toBeVisible();
    await expect(page.locator(".project h3")).toHaveText([
      "NCA Institute ERP", "Bajpai Amul Distributor", "Kaam Setu", "Order Karo", "Ask Anand AI"
    ]);
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await menu.click();
    await expect(page.locator("dialog.menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await page.getByRole("link", { name: "View work" }).click();
    await expect(page).toHaveURL(/#projects$/);
    if (width > 960) {
      await expect(page.locator(".project-index button")).toHaveCount(5);
      await page.locator(".project-index button").filter({ hasText: "Amul Distributor" }).click();
      await expect(page.locator(".pager span")).toHaveText("02 / 05");
      await page.locator(".project-index button").first().click();
      await expect(page.locator(".pager span")).toHaveText("01 / 05");
      await page.getByRole("button", { name: "Next project" }).click();
      await expect(page.locator(".pager span")).toHaveText("02 / 05");
      await page.getByRole("button", { name: "Previous project" }).click();
      await expect(page.locator(".pager span")).toHaveText("01 / 05");
    } else {
      await expect(page.locator(".pager")).toBeHidden();
    }
    await page.locator(".project.nca .project-links a").first().click();
    await expect(page).toHaveURL(/work\/nca\/?$/);
    await page.goBack();
    await expect(page).toHaveURL(/#projects$/);
    await page.getByRole("button", { name: "Recruiter" }).click();
    await page.reload();
    await expect(page.locator(".recruit-summary")).toBeVisible();
    await expect(page.locator(".sculpture")).toBeHidden();
    await expect(page.locator(".switch button").last()).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Creative" }).click();
    await expect(page.locator(".sculpture")).toBeVisible();
  });
}

test("accessible assistant cites experience and handles an outage", async ({ page }) => {
  await page.goto("/");
  await page.locator(".ask-button button").click();
  await page.getByText("Tell me about his internships.").click();
  await expect(page.locator(".sources a")).toHaveAttribute("href", "/#experience");
  await page.route("**/api/ask", route => route.fulfill({ status: 503 }));
  await page.getByLabel("Question about Anand").fill("Which skills?");
  await page.getByLabel("Send question").click();
  await expect(page.getByRole("alert")).toContainText("Try again");
});

test("technology labels follow the signal and respect pause and play", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const labels = page.locator(".tech-marker");
  await expect(labels).toHaveCount(13);
  await expect(page.locator(".tech-marker[data-ai]")).toHaveText(["ChatGPT", "Gemini", "Claude"]);
  const position = () => labels.evaluateAll(nodes =>
    nodes.map(el => (el as HTMLElement).style.transform).join("|"));
  const initial = await position();
  await expect.poll(position).not.toBe(initial);
  await page.getByRole("button", { name: "Pause animation" }).click();
  await expect(page.getByRole("button", { name: "Play animation" })).toBeVisible();
  const still = await position();
  await page.evaluate(() => new Promise<void>(done =>
    requestAnimationFrame(() => requestAnimationFrame(() => done()))));
  expect(await position()).toBe(still);
  await page.getByRole("button", { name: "Play animation" }).click();
  await expect.poll(position).not.toBe(still);
});

test("reduced motion skips the live scene and the PDF is reachable", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".still")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  const response = await request.get("/Anand_Bajpai_Resume.pdf");
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("case study pages and their assets are readable", async ({ page }) => {
  for (const slug of ["nca", "amul", "kaam-setu", "order-karo", "ask-anand"]) {
    await page.goto("/work/" + slug);
    await expect(page.locator("main h1")).toBeVisible();
    await expect.poll(() => page.locator("main figure img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
});
