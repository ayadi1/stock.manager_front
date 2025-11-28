import { z } from "zod";

/**
 * Zod schemas for category form validation
 */

// Base schema with all required fields properly typed
const baseCategorySchema = z.object({
    name: z
        .string()
        .min(1, "Category name is required")
        .max(255, "Category name must be between 1 and 255 characters"),
    hexColor: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/, "Hex color must be in format #RRGGBB"),
    imgFileId: z
        .string()
        .max(255, "Image file ID must be up to 255 characters")
        .optional(),
});

// Create Category Schema
export const createCategorySchema = baseCategorySchema;

// Update Category Schema
export const updateCategorySchema = baseCategorySchema.extend({
    id: z.string().min(1, "Category ID is required"),
});

// Category selection schema for dropdowns
export const categorySelectionSchema = z.object({
    categoryId: z.string().min(1, "Please select a category"),
});

// Category dropdown search schema
export const categoryDropdownSearchSchema = z.object({
    search: z.string().optional(),
    page: z.number().int().min(0).optional(),
    size: z.number().int().min(1).max(100).optional(),
});

// Search Categories Schema
export const getCategoriesSchema = z.object({
    page: z.number().min(0).default(0),
    size: z.number().min(1).max(100).default(10),
    sort: z.string().default("name,asc"),
    search: z.string().default(""),
});

// Type inference from schemas
export type CreateCategoryFormData = z.infer<typeof createCategorySchema>;
export type UpdateCategoryFormData = z.infer<typeof updateCategorySchema>;
export type CategorySelectionFormData = z.infer<typeof categorySelectionSchema>;
export type CategoryDropdownSearchParams = z.infer<typeof categoryDropdownSearchSchema>;
export type GetCategoriesFormData = z.infer<typeof getCategoriesSchema>;
