import { expect, test } from "@playwright/test";

test("a signed-out visitor can choose a pathway, play by keyboard and reset", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /Small discoveries\. Extraordinary possibilities\./i })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Discovery Lab" })).toBeVisible();
  await page.getByRole("link", { name: "Choose an activity" }).click();
  await expect(page).toHaveURL(/#activities$/);
  await page.locator('#pathways a[href="#activities"]').first().click();
  await expect(page).toHaveURL(/#activities$/);
  await page.locator('#lab-preview a[href="#build"]').click();
  await expect(page).toHaveURL(/#build$/);
  await expect(page.locator("#build")).toBeInViewport();
  await page.locator('#guidance a[href="/courses"]').click();
  await expect(page).toHaveURL(/\/courses$/);
  await page.goto("/");
  const paths = page.getByRole("navigation", { name: "Discovery pathways" });
  for (const id of ["discover", "explore", "build", "create"]) {
    await paths.getByRole("link", { name: new RegExp(id, "i") }).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
  }
  await paths.getByRole("link", { name: /discover/i }).click();
  const trail = page.getByRole("region", { name: "Shape trail" });
  await trail.getByRole("radio", { name: "Circle" }).focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await expect(trail.getByRole("button", { name: "Check answer" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(trail.getByRole("status")).toContainText("starts the next pair");
  await trail.getByRole("button", { name: "Start again" }).click();
  await expect(trail.getByRole("radio", { name: "Circle" })).not.toBeChecked();
  await expect(trail.getByRole("status")).toBeEmpty();
});

test("the homepage links to the full course library", async ({ page }) => {
  await page.goto("/");
  const library = page.getByRole("link", { name: "Course library" });
  await expect(library).toHaveAttribute("href", "/courses");
  await library.click();
  await expect(page).toHaveURL(/\/courses$/);
  await expect(page.getByRole("heading", { name: /pick an age path and launch a mission/i })).toBeVisible();
});

test("dashboard redirects unauthenticated users to sign in", async ({ page }) => {
  await page.goto("/dashboard");

  await expect(page).toHaveURL(/\/sign-in/);
});
