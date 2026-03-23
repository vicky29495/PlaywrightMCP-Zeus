import { test as base } from '@playwright/test';

export type HelperFixtures = {
  dbCleanup: void;
  authSetup: void;
};

export const helperFixtures = base.extend<HelperFixtures>({
  dbCleanup: [async ({}, use) => {
    // Before test: placeholder for DB setup if needed
    await use();
    // After test: teardown logic
    console.log('Cleaning up database after test...');
  }, { auto: true }],

  authSetup: async ({}, use) => {
    console.log('Running auth setup...');
    await use();
  }
});
