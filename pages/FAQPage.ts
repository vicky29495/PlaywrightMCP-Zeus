import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class FAQPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Locators for FAQ elements
   */
  get faqQuestions() {
    // Strategy: Look for common FAQ patterns (Question text, Accordion headers)
    return this.page.locator('div[class*="question"], .faq-item, [role="button"]:has-text("?")');
  }

  async selfHealCloseBanner() {
    console.log('Clearing potential banners on FAQ page...');
    await this.closePopups();
    
    // Specific locators that might not be in BasePage
    const specificLocators = [
      this.page.locator("xpath=(//div[@class='css-g5y9jx r-1awozwy r-1777fci r-bztko3'])[16]"),
    ];

    for (const locator of specificLocators) {
      try {
        if (await locator.isVisible({ timeout: 500 })) {
          await locator.click();
          console.log('Specific banner closed successfully.');
          await this.page.waitForTimeout(500);
        }
      } catch (e) {}
    }
    console.log('Banner handling complete.');
  }

  async verifyQuestionsVisible() {
    console.log('Verifying FAQ questions are visible and interactive...');
    
    // Wait for the FAQ container/questions to be stable
    await expect(this.faqQuestions.first()).toBeVisible({ timeout: 15000 });
    
    const count = await this.faqQuestions.count();
    console.log(`Detected ${count} potential FAQ items.`);

    const questionTexts: string[] = [];
    for (let i = 0; i < count; i++) {
      const question = this.faqQuestions.nth(i);
      // Ensure each question is actually visible in the viewport or scrollable
      await expect(question).toBeVisible();
      const text = await question.innerText();
      if (text.trim()) {
        questionTexts.push(text.trim());
        console.log(`Found Question ${i + 1}: "${text.trim().substring(0, 50)}..."`);
      }
    }

    if (questionTexts.length === 0) {
      throw new Error('FAQ questions were detected by locator but no text content was found.');
    }

    console.log(`Successfully verified ${questionTexts.length} FAQ questions with content.`);
    
    // One last check for popups before the test ends to ensure clean screenshot
    await this.closePopups();
    
    return questionTexts.length;
  }
}
