import { test } from '../fixtures/index';
import { YamlParser } from '../utils/yaml-parser';
import { EmailHelper } from '../utils/EmailHelper';
import * as path from 'path';
import { z } from 'zod';

const StepSchema = z.object({
  name: z.string(),
  action: z.enum(['navigate', 'closeTab', 'selfHealClose', 'clickLogin', 'enterEmail', 'enterToken', 'verifyLoginSuccess']),
  url: z.string().optional(),
  email: z.string().optional(),
  password: z.string().optional(),
});

const AuthDefinitionSchema = z.object({
  steps: z.array(StepSchema),
});

const ScenarioSchema = z.record(z.string(), z.any()); // Scenarios are dynamic records
const ScenariosSchema = z.array(ScenarioSchema);

// Load auth definitions
const loginDefPath = path.join(__dirname, '../test-definitions/auth/login-valid.yml');
const loginDataPath = path.join(__dirname, '../data/production/auth-data.yml');

// Run auth tests
const rawAuthScenarios = YamlParser.parse(loginDataPath);
const rawAuthDefinition = YamlParser.parse(loginDefPath);

const authScenarios = ScenariosSchema.parse(rawAuthScenarios);
const authDefinition = AuthDefinitionSchema.parse(rawAuthDefinition);

for (const scenario of authScenarios) {
  const testName = (scenario.testName as string) || 'Unnamed Test';
  test(`${testName} @e2e @regression`, async ({ loginPage }) => {
    console.log(`--- Starting Test: ${testName} ---`);
    for (const step of authDefinition.steps) {
      await test.step(`Step: ${step.name}`, async () => {
        console.log(`Executing step: ${step.name}`);
        switch (step.action) {
          case 'navigate': 
            if (step.url) await loginPage.navigate(step.url); 
            break;
          case 'closeTab': 
            await loginPage.closeTab(); 
            break;
          case 'selfHealClose':
            await loginPage.selfHealCloseButton();
            break;
          case 'clickLogin': 
            await loginPage.clickLogin(); 
            break;
          case 'enterEmail': 
            if (step.email) await loginPage.enterEmail(scenario[step.email] as string); 
            break;
          case 'enterToken':
            // Fetch token from Gmail using credentials from the scenario
            let token = '';
            const maxRetries = 10;
            if (step.email && step.password) {
              for (let i = 0; i < maxRetries; i++) {
                try {
                  token = await EmailHelper.getToken(scenario[step.email] as string, scenario[step.password] as string);
                  if (token) {
                    console.log(`[EXTRACTED TOKEN] Token retrieved from Gmail: ${token}`);
                    break;
                  }
                } catch (e: unknown) {
                  if (i === maxRetries - 1) throw e;
                  await new Promise(res => setTimeout(res, 3000));
                }
              }
              await loginPage.enterToken(token);
            }
            break;
          case 'verifyLoginSuccess': 
            await loginPage.verifyLoginSuccess(); 
            break;
        }
      });
    }
  });
}
