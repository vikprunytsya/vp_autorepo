import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../page_objects/login-page';
import { SignUpPage } from '../page_objects/signup-page';
import { createUser, UserData } from '../test-data/userData';

export const test = base.extend<{
  loginPage: LoginPage;
  signUpPage: SignUpPage;
  user: UserData;
}>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
  user: async ({ page, signUpPage, loginPage }, use) => {
    const user = createUser();

    // New user registration
    await page.goto('/login');
    await signUpPage.startSignup(user.name, user.email);
    await signUpPage.fillAccountInfo(user);
    await expect(signUpPage.accountCreatedMessage).toBeVisible();
    await signUpPage.continueButton.click();
    await loginPage.logout();

    // The test will use the registered user data
    await use(user);

    // Cleanup: log in and delete the account
    await page.goto('/logout');
    await page.goto('/login');
    await loginPage.loginForm(user.email, user.password);
    await signUpPage.deleteAccountLink.click();
    await expect(signUpPage.accountDeletedMessage).toBeVisible();
  },
});

export { expect };