import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { FAQPage } from '../pages/FAQPage';

export type PageFixtures = {
  loginPage: LoginPage;
  faqPage: FAQPage;
};

export const pageFixtures = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  faqPage: async ({ page }, use) => {
    await use(new FAQPage(page));
  },
});
