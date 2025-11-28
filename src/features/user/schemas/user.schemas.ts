import { z } from 'zod';

export const createUserRequestSchema = z.object({
    username: z
        .string()
        .max(255, 'Username must not exceed 255 characters')
        .min(1, 'Username is required'),

    email: z
        .string()
        .email('Email should be valid')
        .max(255, 'Email must not exceed 255 characters'),

    firstName: z
        .string()
        .max(255, 'First name must not exceed 255 characters')
        .min(1, 'First name is required'),

    lastName: z
        .string()
        .max(255, 'Last name must not exceed 255 characters')
        .min(1, 'Last name is required'),

    phoneNumber: z
        .string()
        .max(20, 'Phone number must not exceed 20 characters')
        .optional(),
});

export const updateUserRequestSchema = createUserRequestSchema.extend({
    id: z
        .string()
        .min(1, 'ID is required'),
});

export type CreateUserRequest = z.infer<typeof createUserRequestSchema>;
export type UpdateUserRequest = z.infer<typeof updateUserRequestSchema>;