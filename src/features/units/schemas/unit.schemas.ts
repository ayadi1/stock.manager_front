import { z } from "zod";

/**
 * Zod schemas for unit form validation
 */

// Base schema with all required fields properly typed
const baseUnitSchema = z.object({
    name: z
        .string()
        .min(1, "Unit name is required")
        .max(255, "Unit name must be between 1 and 255 characters"),
    abbreviation: z
        .string()
        .min(1, "Abbreviation is required")
        .max(10, "Abbreviation must be between 1 and 10 characters"),
});

// Create Unit Schema
export const createUnitSchema = baseUnitSchema;

// Update Unit Schema
export const updateUnitSchema = baseUnitSchema.extend({
    id: z.string().min(1, "Unit ID is required"),
});

// Search Units Schema
export const getUnitsSchema = z.object({
    page: z.number().min(0).default(0),
    size: z.number().min(1).max(100).default(10),
    sort: z.string().default("name,asc"),
    search: z.string().default(""),
});

// Type inference from schemas
export type CreateUnitFormData = z.infer<typeof createUnitSchema>;
export type UpdateUnitFormData = z.infer<typeof updateUnitSchema>;
export type GetUnitsFormData = z.infer<typeof getUnitsSchema>;
