import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly cartModal: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.cartModal = page.locator('#cartModal');
    this.continueShoppingButton = page.getByRole('button', {
      name: 'Continue Shopping',
    });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
  }

  async addProductToCart(index: number) {
    const card = this.productCards.nth(index);
    const name = await card.locator('.productinfo p').innerText();
    const price = await card.locator('.productinfo h2').innerText();
    await card.locator('.productinfo .add-to-cart').click();
    return { name, price };
  }
}
