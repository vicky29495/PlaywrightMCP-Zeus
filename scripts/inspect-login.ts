import { chromium } from '@playwright/test';

(async () => {
  // Execute in headed mode as requested
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('Navigating to https://nil-dev.rallyhub.net/ ...');
  await page.goto('https://nil-dev.rallyhub.net/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  
  // Wait for 10 seconds for any popups
  console.log('Waiting 10 seconds for any popups...');
  await page.waitForTimeout(10000);
  
  console.log('Attempting to clear popups by pressing Escape...');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(2000);

  console.log('Clicking "LOG IN" button with provided XPath...');
  try {
    // Using the user-provided XPath
    await page.locator("(//div[.='LOG IN'])[1]").click({ force: true, timeout: 10000 });
    console.log('Success: Clicked LOG IN using provided XPath.');
  } catch (e: any) {
    console.error('Failed to click LOG IN using provided XPath. Error:', e.message);
    
    // Fallback logic
    console.log('Trying fallback logic...');
    try {
      await page.getByText(/^LOG IN$/i).first().click({ force: true, timeout: 5000 });
      console.log('Clicked LOG IN (getByText fallback).');
    } catch (e2) {
      console.log('Fallback failed.');
    }
  }
  
  console.log('Waiting for login fields to appear...');
  await page.waitForTimeout(5000);
  
  // Take a screenshot to confirm the state
  await page.screenshot({ path: 'login-fields-snapshot.png' });
  console.log('Snapshot taken: login-fields-snapshot.png');
  
  console.log('Script execution complete. Closing browser in 5 seconds...');
  await page.waitForTimeout(5000);
  await browser.close();
})();
