
import { z } from "zod";

export const EstimateItemShema = z.object({
    productId: z.string().min(1, "Product ID is required"),
    quantity: z.number().min(1, "Quantity must be at least 1"),
    unitPrice: z.number().min(0.01, "Unit price must be at least 0.01"),
    taxRate: z.number().min(0, "Tax rate must be at least 0"),
    index: z.number().int().optional()
});

// Match DTOs: estimateDate and dueDate are ISO date strings (YYYY-MM-DD)
const isoDateOnly = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/i, "Date must be in YYYY-MM-DD format")
    .refine((val) => !Number.isNaN(Date.parse(val)), "Invalid date value");

export const createEstimateShema = z.object({
    header: z.string().max(1000, "Header must not exceed 1000 characters"),
    footer: z.string().max(1000, "Footer must not exceed 1000 characters"),
    dueDate: isoDateOnly,
    items: z.array(EstimateItemShema),
    clientId: z.string().min(1, "Client ID is required"),
    taxRate: z.number().min(0, "Tax rate must be positive"),
    comment: z
        .string()
        .max(255, "Comment must not exceed 255 characters")
        .optional(),
});

export type EstimateFormValues = z.infer<typeof createEstimateShema>;