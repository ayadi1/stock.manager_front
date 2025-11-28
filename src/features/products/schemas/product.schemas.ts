import { z } from "zod";

/**
 * Zod schemas for product form validation
 */

// Base schema with all required fields properly typed
const baseProductSchema = z.object({
    name: z
        .string()
        .min(1, "Name must be between 1 and 255 characters")
        .max(255, "Name must be between 1 and 255 characters"),
    sku: z
        .string()
        .max(255, "SKU must be up to 255 characters")
        .optional(),
    description: z
        .string()
        .max(500, "Description must be up to 500 characters")
        .optional(),
    purchasePrice: z
        .number()
        .min(0, "Purchase price must be greater than or equal to 0"),
    sellingPrice: z
        .number()
        .min(0, "Selling price must be greater than or equal to 0"),
    imgFileId: z
        .string()
        .max(255, "Image file ID must be up to 255 characters")
        .optional(),
    expirationDate: z
        .string()
        .optional(),
    categoryId: z
        .string()
        .min(1, "Category is required"),
    unitId: z
        .string()
        .min(1, "Unit is required"),
    storeId: z
        .string()
        .min(1, "Unit is required"),
    quantityInStock: z
        .number()
        .min(0, "Quantity in stock must be greater than or equal to 0"),
    minimumRequiredStock: z
        .number()
        .min(0, "Minimum required stock must be greater than or equal to 0")
});

// Create Product Schema
export const createProductSchema = baseProductSchema;

// Update Product Schema
export const updateProductSchema = baseProductSchema.extend({
    id: z.string().min(1, "Product ID is required"),
});

// Product selection schema for dropdowns
export const productSelectionSchema = z.object({
    productId: z.string().min(1, "Please select a product"),
});

// Product dropdown search schema
export const productDropdownSearchSchema = z.object({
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
export type CreateProductFormData = z.infer<typeof createProductSchema>;
export type UpdateProductFormData = z.infer<typeof updateProductSchema>;
export type ProductSelectionFormData = z.infer<typeof productSelectionSchema>;
export type ProductDropdownSearchParams = z.infer<typeof productDropdownSearchSchema>;
export type GetCategoriesFormData = z.infer<typeof getCategoriesSchema>;
