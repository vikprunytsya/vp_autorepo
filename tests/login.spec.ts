import { test, expect } from "@playwright/test";
import { LoginPage } from "../page_objects/login.spec";

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await page.goto('/login');
})
test('Login with valid credentials', async ({ page }) => {
    await loginPage.loginForm(process.env.TEST_USER_EMAIL || '', process.env.TEST_USER_PASSWORD || '');
    await expect(page.getByText(`Logged in as ${process.env.TEST_USER_NAME}`)).toBeVisible();
    })

test('Login with invalid email ', async ({ page }) => {
    await loginPage.loginForm('invalid@email.com', process.env.TEST_USER_PASSWORD || '');
    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
})

test('Login with invalid password ', async ({ page }) => {
    await loginPage.loginForm(process.env.TEST_USER_EMAIL || '', 'invalid-password');
    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
})