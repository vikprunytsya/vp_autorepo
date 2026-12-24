import { test, expect } from '@playwright/test';
import { ProductsPage } from '../page_objects/products-page';
import { CartPage } from '../page_objects/cart-page';

test('Add two products to cart and verify them', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  await page.goto('/products');

  const first = await productsPage.addProductToCart(0);
  await expect(productsPage.cartModal).toBeVisible();
  await productsPage.continueShoppingButton.click();

  const second = await productsPage.addProductToCart(1);
  await productsPage.viewCartLink.click();
  await expect(cartPage.cartRows).toHaveCount(2);
  await expect(cartPage.rowByName(first.name)).toContainText(first.price);
  await expect(cartPage.rowByName(second.name)).toContainText(second.price);
});

test('Verify Product quantity in Cart', async ({ page }) => {
    
})

test('Remove product from cart', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  await page.goto('/products');

  const product = await productsPage.addProductToCart(0);
  await productsPage.viewCartLink.click();

  await expect(cartPage.rowByName(product.name)).toBeVisible();
  await cartPage.removeProduct(product.name);
  await expect(cartPage.rowByName(product.name)).toHaveCount(0);
});