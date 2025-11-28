import { isAxiosError, type AxiosError } from "axios";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { ApiResponse, ErrorDetails } from "../types/api";

/**
 * Extracts backend validation errors (HTTP 400) from an axios error and
 * returns them as a table mapping field -> array of messages.
 * Returns undefined if no validation errors are present.
 */
export function getApiValidationErrors(
    error: unknown
): Record<string, string[]> | undefined {
    if (!isAxiosError(error)) return undefined;

    const axiosErr = error as AxiosError;
    const status = axiosErr.response?.status;
    if (status !== 400) return undefined;

    const data = axiosErr.response?.data as (ApiResponse | { error?: ErrorDetails }) | undefined;
    const apiError = data && typeof data === "object" && "error" in data
        ? (data as { error?: ErrorDetails }).error
        : undefined;

    const validation = apiError?.validationErrors;
    if (!validation) return undefined;

    const table: Record<string, string[]> = {};
    Object.entries(validation).forEach(([field, messages]) => {
        table[field] = Array.isArray(messages)
            ? messages.map((m) => String(m))
            : [String(messages ?? "")];
    });

    return table;
}

/**
 * Applies backend validation errors (HTTP 400) to a react-hook-form instance.
 * Returns true if the error was recognized and applied, false otherwise.
 */
export function applyApiValidationErrors<T extends FieldValues>(
    error: unknown,
    setError: UseFormSetError<T>,
    opts?: { log?: boolean }
): boolean {
    const table = getApiValidationErrors(error);
    if (!table) return false;

    if (opts?.log) {
        console.log(table);
    }

    Object.entries(table).forEach(([field, messages]) => {
        setError(field as Path<T>, {
            type: "manual",
            message: messages.join(" "),
        });
    });

    return true;
}
