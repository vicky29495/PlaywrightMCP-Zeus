import { faker } from '@faker-js/faker';
import { z } from 'zod';

/**
 * Zod Schema for User Data
 * Using .strict() to ensure no extra fields are present
 */
export const UserSchema = z.object({
  id: z.string().uuid(),
  username: z.string().min(3),
  email: z.string().email(),
  role: z.enum(['admin', 'user', 'guest']),
  createdAt: z.string().datetime(),
}).strict();

export type User = z.infer<typeof UserSchema>;

/**
 * Factory for creating dynamic User data
 */
export const UserFactory = {
  create(overrides?: Partial<User>): User {
    const defaultUser: User = {
      id: faker.string.uuid(),
      username: faker.internet.username(),
      email: faker.internet.email(),
      role: faker.helpers.arrayElement(['admin', 'user', 'guest']),
      createdAt: faker.date.recent().toISOString(),
    };

    const userData = { ...defaultUser, ...overrides };
    
    // Validate the generated data against the schema
    return UserSchema.parse(userData);
  },

  createMany(count: number, overrides?: Partial<User>): User[] {
    return Array.from({ length: count }, () => this.create(overrides));
  }
};
