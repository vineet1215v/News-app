import { z } from 'zod';
import { stats, features, posts } from './schema';

export const api = {
  stats: {
    list: {
      method: 'GET' as const,
      path: '/api/stats',
      responses: {
        200: z.array(z.custom<typeof stats.$inferSelect>()),
      },
    },
  },
  features: {
    list: {
      method: 'GET' as const,
      path: '/api/features',
      responses: {
        200: z.array(z.custom<typeof features.$inferSelect>()),
      },
    },
  },
  posts: {
    list: {
      method: 'GET' as const,
      path: '/api/posts',
      input: z.object({
        category: z.enum(['blog', 'update']).optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof posts.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
