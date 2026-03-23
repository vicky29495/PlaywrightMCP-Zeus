import { Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class Header extends BaseComponent {
  constructor(page: Page) {
    super(page, 'header, nav, .header-container'); // Common selectors for header
  }

  get logoutButton() {
    return this.root.getByRole('button', { name: /Logout|Profile/i });
  }

  async logout() {
    await this.logoutButton.click();
  }
}
