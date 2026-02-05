import { z } from 'zod';

export const createContactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z
    .string()
    .email('Invalid email address')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  phone: z
    .string()
    .min(3, 'Phone must be at least 3 characters')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  company: z
    .string()
    .min(1, 'Company must be at least 1 character')
    .optional()
    .or(z.literal('').transform(() => undefined)),
});

export type CreateContactInput = z.infer<typeof createContactSchema>;

