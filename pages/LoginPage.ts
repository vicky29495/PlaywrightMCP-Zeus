import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { Header } from './components/Header';

export class LoginPage extends BasePage {
  public readonly header: Header;

  constructor(page: Page) {
    super(page);
    this.header = new Header(page);
  }

  async selfHealCloseButton() {
    await this.closePopups();
    // Specific locators for this page that might not be in BasePage
    const specificLocators = [
      this.page.locator("xpath=(//div[@class='css-g5y9jx r-1awozwy r-1777fci r-bztko3'])[16]"),
    ];

    for (const locator of specificLocators) {
      try {
        if (await locator.isVisible({ timeout: 500 })) {
          await locator.click();
          console.log(`Self-healing success: Specific close button clicked.`);
          await this.page.waitForTimeout(500);
        }
      } catch (e) {}
    }
    console.log('Self-healing complete.');
  }

  async clickLogin() {
    console.log('Attempting to click LOG IN button...');
    
    // Clear any popups before clicking
    await this.closePopups();
    
    // Strategy 1: Try by Role (Button)
    const loginByRole = this.page.getByRole('button', { name: /LOG IN/i });
    try {
      if (await loginByRole.isVisible({ timeout: 5000 })) {
        await loginByRole.click();
        console.log('Success: Clicked LOG IN using Role (button).');
        return;
      }
    } catch (e: any) {
      console.log('Role-based click failed, trying fallback...');
    }

    // Strategy 2: Try by Label (matches priority)
    try {
      const loginByLabel = this.page.getByLabel(/LOG IN/i);
      if (await loginByLabel.isVisible({ timeout: 2000 })) {
        await loginByLabel.click();
        console.log('Success: Clicked LOG IN using Label.');
        return;
      }
    } catch (e: any) {
      console.log('Label-based click failed, trying text fallback...');
    }

    // Strategy 3: Try by Text (matches DIV/SPAN etc)
    try {
      const loginByText = this.page.getByText(/^LOG IN$/i).first();
      await loginByText.click({ force: true, timeout: 5000 });
      console.log('Success: Clicked LOG IN using Text (strict match).');
      return;
    } catch (e: any) {
      console.log('Strict text match click failed, trying fuzzy text fallback...');
    }

    // Strategy 4: Fuzzy Text fallback with locator
    try {
      const loginByTextFuzzy = this.page.locator(':text-is("LOG IN"), :text("LOG IN")').first();
      await loginByTextFuzzy.click({ force: true, timeout: 5000 });
      console.log('Success: Clicked LOG IN using Fuzzy Text fallback.');
      return;
    } catch (e: any) {
      console.log('Fuzzy text fallback failed, trying specific class locator...');
    }

    // Strategy 5: Specific class from inspection
    try {
      const loginByClass = this.page.locator('.r-1loqt21').filter({ hasText: 'LOG IN' }).first();
      await loginByClass.click({ force: true, timeout: 5000 });
      console.log('Success: Clicked LOG IN using specific class.');
      return;
    } catch (e: any) {
      console.error('Failed to click LOG IN button using any strategy.');
      throw e;
    }
  }

  async closeTab() {
    // If there is more than one tab open, close the last one (newly opened)
    const allPages = this.page.context().pages();
    if (allPages.length > 1) {
      await allPages[allPages.length - 1].close();
      console.log('Closed the newly opened tab.');
    } else {
      console.log('No additional tabs to close. Only the main page is open.');
    }
  }

  async enterEmail(email: string) {
    // Priority: getByLabel > getByPlaceholder
    const emailInput = this.page.getByLabel(/email/i).or(this.page.getByPlaceholder(/email/i));
    await emailInput.fill(email);
    await this.page.keyboard.press('Enter');
  }

  async enterToken(token: string) {
    console.log(`[ACTION] Entering token into the UI: ${token}`);
    // Priority: getByLabel > getByPlaceholder
    const tokenInput = this.page.getByLabel(/code/i).or(this.page.getByPlaceholder(/code/i));
    await tokenInput.fill(token);
    await this.page.keyboard.press('Enter');
  }

  async verifyLoginSuccess() {
    // Check for a dashboard element or a 'Logout' button using the header component
    await expect(this.header.logoutButton).toBeVisible({ timeout: 15000 });
    console.log('Login successful! Clearing any remaining banners...');
    await this.closePopups();
    console.log('Verification complete.');
  }
}
