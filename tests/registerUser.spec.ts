import { test, expect } from "@playwright/test";
import { SignUpPage } from "../page_objects/signup-page";
import { createUser } from "../test-data/userData";

test.describe("Register User", () => {
  test("Should register a new user successfully", async ({ page }) => {
    const signUpPage = new SignUpPage(page);
    const user = createUser();

    await page.goto('/login');
    await signUpPage.startSignup(user.name, user.email);
    await signUpPage.fillAccountInfo(user);

    await expect(signUpPage.accountCreatedMessage).toBeVisible();
    await signUpPage.continueButton.click();
    await expect(signUpPage.loggedInAs).toContainText(user.name);
    await signUpPage.deleteAccountLink.click();
    await expect(signUpPage.accountDeletedMessage).toBeVisible();
    await signUpPage.continueButton.click();
  });
});