import { z } from 'zod';
import { stats, features, posts, users } from './schema';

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
  auth: {
    register: {
      method: 'POST' as const,
      path: '/api/auth/register',
      input: z.object({
        username: z.string().min(3).max(50),
        password: z.string().min(6),
        role: z.enum(['user', 'admin', 'news_reporter']),
      }),
      responses: {
        201: z.object({ message: z.string(), user: z.custom<typeof users.$inferSelect>() }),
        400: z.object({ message: z.string() }),
      },
    },
    login: {
      method: 'POST' as const,
      path: '/api/auth/login',
      input: z.object({
        username: z.string(),
        password: z.string(),
      }),
      responses: {
        200: z.object({ message: z.string(), user: z.custom<typeof users.$inferSelect>() }),
        401: z.object({ message: z.string() }),
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/auth/logout',
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/auth/me',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.object({ message: z.string() }),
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
