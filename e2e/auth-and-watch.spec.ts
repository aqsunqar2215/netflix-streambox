import { expect, test } from "@playwright/test";

test("signup, browse, watch, logout and login again", async ({ page }) => {
  const seed = Date.now();
  const fullName = `Tester ${seed}`;
  const email = `tester.${seed}@example.com`;
  const password = "StrongPass123!";

  await page.goto("/signup");
  await page.getByTestId("full-name-input").fill(fullName);
  await page.getByTestId("email-input").fill(email);
  await page.getByTestId("password-input").fill(password);
  await page.getByTestId("signup-submit").click();

  await expect(page).toHaveURL(/\/browse$/);
  await expect(page.getByTestId("user-greeting")).toContainText(fullName);

  await page.getByTestId("featured-watch-button").click();
  await expect(page).toHaveURL(/\/watch\//);
  await expect(page.getByTestId("watch-player")).toBeVisible();
  await expect(page.getByTestId("watch-title")).toBeVisible();

  await page.getByTestId("logout-button").click();
  await expect(page).toHaveURL(/\/login$/);

  await page.getByTestId("email-input").fill(email);
  await page.getByTestId("password-input").fill(password);
  await page.getByTestId("login-submit").click();
  await expect(page).toHaveURL(/\/browse$/);
});
