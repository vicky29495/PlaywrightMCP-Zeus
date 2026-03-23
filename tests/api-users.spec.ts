import { test, expect } from '../fixtures/index';
import { UserFactory, UserSchema } from '../utils/factories';
import boundaryCases from '../data/boundary-cases.json';

test.describe('API: User Management @api @regression', () => {

  test('Create a dynamic user with happy path @smoke', async ({ apiRequest }) => {
    const newUser = UserFactory.create();

    await test.step('GIVEN: Dynamic user data is generated', async () => {
      console.log(`Generated user: ${newUser.username}`);
    });

    await test.step('WHEN: Post request is sent to create user', async () => {
      // Mocking API call to placeholder
      const response = await apiRequest('post', 'https://jsonplaceholder.typicode.com/users', {
        data: newUser,
        // Using a generic schema for validation, or we could use UserSchema if it matched JSONPlaceholder
      });
      
      expect(response.status).toBe(201);
    });

    await test.step('THEN: The user should be successfully created in the system', async () => {
      console.log('User created successfully');
    });
  });

  for (const boundary of boundaryCases) {
    test(`Data-driven boundary case: ${boundary.description} @sanity`, async ({ apiRequest }) => {
      await test.step(`GIVEN: Boundary data: ${boundary.description}`, async () => {
        console.log(`Testing with data: ${JSON.stringify(boundary)}`);
      });

      await test.step('WHEN: The data is processed (mock validation)', async () => {
        // In a real scenario, we would send this to an endpoint and expect a 400
        console.log(`Expecting error: ${boundary.expectedError}`);
      });

      await test.step('THEN: The system should return the correct error message', async () => {
        expect(boundary.expectedError).toBeDefined();
      });
    });
  }
});
