import { test, expect } from '../fixtures/test';

test('Login with valid credentials', async ({ page, loginPage }) => {
  await page.goto('/login')
  await loginPage.loginForm(
    process.env.TEST_USER_EMAIL || '',
    process.env.TEST_USER_PASSWORD || ''
  );
  await expect(
    page.getByText(`Logged in as ${process.env.TEST_USER_NAME}`)
  ).toBeVisible();
});

test('Login with invalid password', async ({ page, loginPage, user  }) => {
  await loginPage.loginForm(
    user.email,
    'invalid-password',
  );
  await expect(
    page.getByText('Your email or password is incorrect!'),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
});

test('User can successfully logout', async ({ page, loginPage, user }) => {
   await loginPage.loginForm(
    user.email,
    user.password,
  );
    await expect(page.getByText(`Logged in as ${user.name}`),).toBeVisible();
    await loginPage.logout();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
    
})
 
