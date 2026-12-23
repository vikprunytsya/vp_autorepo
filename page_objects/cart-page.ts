import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartRows = page.locator('#cart_info_table tbody tr');
  }

  rowByName(name: string): Locator {
    return this.cartRows.filter({ hasText: name });
  }
}
