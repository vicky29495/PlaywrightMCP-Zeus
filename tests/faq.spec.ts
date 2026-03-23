import { test, expect } from '../fixtures/index';

test('FAQ Page - Verify Questions After Closing Banner @smoke @regression', async ({ faqPage }) => {
  console.log('--- Starting FAQ Verification Test ---');

  await test.step('GIVEN: The user navigates to the FAQ page', async () => {
    await faqPage.navigate('https://nil-dev.rallyhub.net/faq');
  });

  await test.step('WHEN: A popup banner appears and is closed', async () => {
    // Explicitly uses our self-heal method with implicit waits as requested
    await faqPage.selfHealCloseBanner();
  });

  await test.step('THEN: The FAQ questions should be visible on the page', async () => {
    const questionCount = await faqPage.verifyQuestionsVisible();
    expect(questionCount).toBeGreaterThan(0);
    console.log(`Successfully verified FAQ page with ${questionCount} questions displayed.`);
  });
});
