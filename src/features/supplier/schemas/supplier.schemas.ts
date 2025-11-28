import { z } from "zod";

/**
 * Zod schemas for supplier form validation
 */

// Base schema with all required fields properly typed
const baseSupplierSchema = z.object({
    name: z.string()
        .min(1, "Name must be between 1 and 255 characters")
        .max(255, "Name must be between 1 and 255 characters"),
    email: z.string()
        .min(1, "Email must be between 1 and 255 characters")
        .max(255, "Email must be between 1 and 255 characters")
        .email("Email should be valid"),
    phoneNumber: z.string()
        .min(1, "Phone number must be between 1 and 15 characters")
        .max(15, "Phone number must be between 1 and 15 characters"),
    address: z.string()
        .min(1, "Address must be between 1 and 255 characters")
        .max(255, "Address must be between 1 and 255 characters"),
});

// Create Supplier Schema
export const createSupplierSchema = baseSupplierSchema;

// Update Supplier Schema
export const updateSupplierSchema = baseSupplierSchema.extend({
    id: z.string().min(1, "Supplier ID is required"),
});

// Search Suppliers Schema
export const getSuppliersSchema = z.object({
    page: z.number().min(0).default(0),
    size: z.number().min(1).max(100).default(10),
    sort: z.string().default("name,asc"),
    search: z.string().default(""),
});

// Type inference from schemas
export type CreateSupplierFormData = z.infer<typeof createSupplierSchema>;
export type UpdateSupplierFormData = z.infer<typeof updateSupplierSchema>;
export type GetSuppliersFormData = z.infer<typeof getSuppliersSchema>;
