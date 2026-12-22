import { test, expect } from '@playwright/test';
import { SignUpPage } from '../page_objects/signup-page';
import { createUser } from '../test-data/userData';
import { LoginPage } from '../page_objects/login-page';

test.beforeEach(async ({ page }) => {
  await page.goto('/login');
});

test.describe('Register User', () => {
  test('Should register a new user successfully', async ({ page }) => {
    const signUpPage = new SignUpPage(page);
    const user = createUser();

    await signUpPage.startSignup(user.name, user.email);
    await signUpPage.fillAccountInfo(user);

    await expect(signUpPage.accountCreatedMessage).toBeVisible();
    await signUpPage.continueButton.click();
    await expect(signUpPage.loggedInAs).toContainText(user.name);
    await signUpPage.deleteAccountLink.click();
    await expect(signUpPage.accountDeletedMessage).toBeVisible();
    await signUpPage.continueButton.click();
  });

  test('Should not register a user with an existing email', async ({
    page,
  }) => {
    const signUpPage = new SignUpPage(page);
    const user = createUser();
    const loginPage = new LoginPage(page);

    await signUpPage.startSignup(user.name, user.email);
    await signUpPage.fillAccountInfo(user);
    await expect(signUpPage.accountCreatedMessage).toBeVisible();

    try {
      await signUpPage.continueButton.click();
      await expect(signUpPage.loggedInAs).toContainText(user.name);
      await loginPage.logout();
      await expect(page).toHaveURL(/\/login/);

      await signUpPage.startSignup(user.name, user.email);
      await expect(signUpPage.signupErrorMessage).toBeVisible();
    } finally {
      await loginPage.loginForm(user.email, user.password);
      await signUpPage.deleteAccountLink.click();
      await expect(signUpPage.accountDeletedMessage).toBeVisible();
    }
  });
});
