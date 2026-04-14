import { z } from 'zod';

export const AuthValidation = {
  register: z.object({
    body: z.object({
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(6),
      phone: z.string().optional(),
      role: z.enum([
        'USER',
        'ADMIN',
        'SELLER',
        'MODERATOR',
        'DELIVERY_BOY',
      ]).optional(),
    }),
  }),

  login: z.object({
    body: z.object({
      email: z.string().email(),
      password: z.string(),
    }),
  }),
};