import { test as base, APIResponse } from '@playwright/test';
import { z } from 'zod';

export type APIFixtures = {
  apiRequest: <T>(
    method: 'get' | 'post' | 'put' | 'delete',
    url: string,
    options?: {
      data?: unknown;
      params?: Record<string, string | number | boolean>;
      headers?: Record<string, string>;
      schema?: z.ZodSchema<T>;
    }
  ) => Promise<{ status: number; data: T }>;
};

export const apiFixtures = base.extend<APIFixtures>({
  apiRequest: async ({ request }, use) => {
    const apiRequest = async <T>(
      method: 'get' | 'post' | 'put' | 'delete',
      url: string,
      options?: {
        data?: unknown;
        params?: Record<string, string | number | boolean>;
        headers?: Record<string, string>;
        schema?: z.ZodSchema<T>;
      }
    ): Promise<{ status: number; data: T }> => {
      const response: APIResponse = await request[method](url, {
        data: options?.data,
        params: options?.params,
        headers: options?.headers,
      });

      const status = response.status();
      const responseBody = await response.json() as unknown;

      if (options?.schema) {
        const validation = options.schema.safeParse(responseBody);
        if (!validation.success) {
          throw new Error(`API response validation failed: ${validation.error.message}`);
        }
        return { status, data: validation.data };
      }

      // If no schema is provided, return responseBody as T (use with caution)
      return { status, data: responseBody as T };
    };

    await use(apiRequest);
  },
});
