
import { z } from "zod";
import { CommandType } from "../types/command.types";

export const CommandItemShema = z.object({
    productId: z.string().min(1, "Product ID is required"),
    quantity: z.number().min(1, "Quantity must be at least 1"),
    unitPrice: z.number().min(0.01, "Unit price must be at least 0.01"),
    taxRate: z.number().min(0, "Tax rate must be at least 0"),
    index: z.number().int()
});

// Match DTOs: commandDate and dueDate are ISO date strings (YYYY-MM-DD)
const isoDateOnly = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/i, "Date must be in YYYY-MM-DD format")
    .refine((val) => !Number.isNaN(Date.parse(val)), "Invalid date value");

export const createCommandShema = z.object({
    reference: z.string().min(1, "Reference is required").max(100, "Reference must not exceed 100 characters"),
    header: z.string().max(1000, "Header must not exceed 1000 characters"),
    footer: z.string().max(1000, "Footer must not exceed 1000 characters"),
    commandDate: isoDateOnly,
    dueDate: isoDateOnly,
    items: z.array(CommandItemShema),
    clientId: z.string().min(1, "Client ID is required"),
    taxRate: z.number().min(0, "Tax rate must be positive"),
    comment: z
        .string()
        .max(255, "Comment must not exceed 255 characters")
        .optional(),
    commandType: z.nativeEnum(CommandType)
});

export type CommandFormValues = z.infer<typeof createCommandShema>;