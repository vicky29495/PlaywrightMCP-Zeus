import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(url: string) {
    await this.page.goto(url);
    await this.closePopups();
  }

  async closePopups() {
    console.log('Checking for common banners/popups to clear...');
    
    // Strategy 0: Escape key
    await this.page.keyboard.press('Escape');
    
    const locators = [
      this.page.getByRole('button', { name: /close|x/i }),
      this.page.getByLabel(/close|x/i),
      this.page.getByPlaceholder(/close/i),
      this.page.getByText(/close/i),
      this.page.locator('button[aria-label*="close"i]'),
      this.page.locator('.close-button, .close, .modal-close'),
      this.page.locator('.css-g5y9jx.r-1loqt21.r-1otgn73.r-1awozwy').first(),
    ];

    for (const locator of locators) {
      try {
        if (await locator.isVisible({ timeout: 500 })) {
          await locator.click();
          console.log(`Success: Popup closed using a common locator.`);
          await this.page.waitForTimeout(500);
        }
      } catch (e) {
        // Continue
      }
    }
  }

  async waitForURL(pattern: string | RegExp, timeout = 15000) {
    await this.page.waitForURL(pattern, { timeout });
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }
}
