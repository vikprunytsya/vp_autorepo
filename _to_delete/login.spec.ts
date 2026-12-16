import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test.describe('Login', () => {
  test('valid user can log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!);
    await expect(loginPage.loggedInAs).toContainText(process.env.TEST_USER_NAME!);
  });

  test('wrong password shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(process.env.TEST_USER_EMAIL!, 'definitely-wrong-password');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.loggedInAs).toBeHidden();
  });
});
