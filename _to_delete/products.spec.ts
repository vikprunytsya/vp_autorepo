import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/products-page';

test.describe('Products', () => {
  test('products list is not empty', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.open();
    expect(await products.productCards.count()).toBeGreaterThan(0);
  });

  test('search returns matching products', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.open();
    await products.search('Dress');
    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    await expect(products.productCards.first()).toBeVisible();
    await expect(products.productCards.first()).toContainText(/dress/i);
  });
});
