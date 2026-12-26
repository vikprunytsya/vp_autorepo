import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly quantityInput: Locator;
  readonly productName: Locator;
  readonly cartModal: Locator;
  readonly viewCartLink: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantityInput = page.locator('#quantity');
    this.productName = page.locator('.product-information h2');
    this.cartModal = page.locator('#cartModal');
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
  }

  async addToCartWithQuantity(quantity: number) {
    await this.quantityInput.fill(quantity.toString());
    const name = await this.productName.innerText();
    await this.addToCartButton.click();
    return { name };
  }
}
