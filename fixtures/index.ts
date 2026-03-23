import { mergeTests } from '@playwright/test';
import { pageFixtures } from './page-fixtures';
import { apiFixtures } from './api-fixtures';
import { helperFixtures } from './helper-fixtures';

export const test = mergeTests(pageFixtures, apiFixtures, helperFixtures);
export { expect } from '@playwright/test';
