import { z } from "zod";

/**
 * Zod schemas for store form validation
 */

// Base schema with all required fields properly typed
const baseStoreSchema = z.object({
    adminId: z.string().min(1, "Admin ID is required"),
    warehouse: z.object({
        name: z.string().min(1, "Name must be between 1 and 255 characters").max(255),
        phone: z.string().min(1, "Phone must be between 1 and 255 characters").max(255),
        location: z.string().max(255, "Location must be less than 255 characters").optional(),
        longitude: z.number().optional(),
        latitude: z.number().optional(),
    }),
    name: z.string().min(1, "Name must be between 1 and 255 characters").max(255),
    phone: z.string().min(1, "Phone must be between 1 and 255 characters").max(255),
    email: z.string().max(255, "Email must be up to 255 characters").email("Email should be valid"),
    location: z.string().max(255, "Location must be less than 255 characters").optional(),
    longitude: z.number().optional(),
    latitude: z.number().optional(),
});

// Create Store Schema
export const createStoreSchema = baseStoreSchema;

// Update Store Schema
export const updateStoreSchema = baseStoreSchema.extend({
    id: z.string().min(1, "Store ID is required"),
});

// Search Stores Schema
export const getStoresSchema = z.object({
    page: z.number().min(0).default(0),
    size: z.number().min(1).max(100).default(10),
    sort: z.string().default("name,asc"),
    search: z.string().default(""),
});

// Type inference from schemas
export type CreateStoreFormData = z.infer<typeof createStoreSchema>;
export type UpdateStoreFormData = z.infer<typeof updateStoreSchema>;
export type GetStoresFormData = z.infer<typeof getStoresSchema>;
