import { test, expect } from '../fixtures/index';
import { EmailHelper } from '../utils/EmailHelper';

test('Valid Login Test - RallyHub @smoke @regression', async ({ page, loginPage }) => {
  test.setTimeout(90000);
  const email = 'anudeep@rallytown.com';
  // Use environment variable for the Gmail password
  const password = process.env.GMAIL_PASSWORD || 'FallbackPasswordIfEnvNotSet'; 

  console.log('--- Starting Valid Login Test ---');
  
  await test.step('GIVEN: The user navigates to RallyHub', async () => {
    await loginPage.navigate('https://nil-dev.rallyhub.net/');
  });

  await test.step('WHEN: Clear popups (Self-heal close button)', async () => {
    await loginPage.selfHealCloseButton();
  });

  await test.step('AND: The user clicks the login button', async () => {
    await loginPage.clickLogin();
  });

  await test.step('AND: The user enters their email address', async () => {
    await loginPage.enterEmail(email);
  });

  await test.step('AND: The user fetches and enters authentication token', async () => {
    let token = '';
    const maxRetries = 10;
    const retryInterval = 5000; // Increased interval slightly

    // Give some time for the email to arrive after clicking login/entering email
    console.log('Waiting 5 seconds for the authentication email to be sent...');
    await page.waitForTimeout(5000);

    for (let i = 0; i < maxRetries; i++) {
      try {
        token = await EmailHelper.getToken(email, password);
        if (token) {
          console.log(`[EXTRACTED TOKEN] Token found in Gmail: ${token}`);
          // Enter the token instead of returning
          await loginPage.enterToken(token);
          return; 
        }
      } catch (e: any) {
        if (i === maxRetries - 1) {
          console.log('Token fetching failed after maximum retries: ' + e.message);
          throw e; // Fail the test if we can't get the token
        } else {
          console.log(`Retrying IMAP fetch (${i + 1}/${maxRetries}) in ${retryInterval/1000}s...`);
          await new Promise(res => setTimeout(res, retryInterval));
        }
      }
    }
  });

  await test.step('THEN: The user should be successfully logged in', async () => {
    await loginPage.verifyLoginSuccess();
    // Final check for banners to ensure a clean report screenshot
    await loginPage.closePopups();
  });
});
