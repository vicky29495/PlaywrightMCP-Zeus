import { Page, Locator } from '@playwright/test';

export abstract class BaseComponent {
  protected readonly root: Locator;

  constructor(protected readonly page: Page, selector: string | Locator) {
    this.root = typeof selector === 'string' ? page.locator(selector) : selector;
  }

  async isVisible(): Promise<boolean> {
    return await this.root.isVisible();
  }

  async click(): Promise<void> {
    await this.root.click();
  }
}
