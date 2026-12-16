import {test, expect} from "@playwright/test";


test.beforeEach(async ({ page }) => {
  await page.goto('/products');
})

test('Products page is accessible with products displayed', async ({ page }) => {
    await expect(page).toHaveURL(/\/products/);
    await expect(page.getByText('All Products')).toBeVisible();
    await expect(page.locator('.product-image-wrapper')).not.toHaveCount(0);
})

test('Search product functionality works correctly', async ({ page }) => {
    const products = await page.locator('.product-image-wrapper').count();
    await page.locator('#search_product').fill('Dress');
    await page.locator('#submit_search').click();
    await expect(page.getByText('Searched Products')).toBeVisible();

    const cards = await page.locator('.product-image-wrapper').count();
    expect(cards).toBeGreaterThan(0)
    expect(cards).toBeLessThan(products);
})