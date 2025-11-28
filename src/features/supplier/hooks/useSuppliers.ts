import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { supplierApi } from "../services/supplier.api";
import type { GetSuppliersFromDropdownDto, GetSuppliersFromPaginationDto } from "../types/supplier.types";
import type { AxiosError } from "axios";
import { applyApiValidationErrors } from "@/core";
import type { FieldValues, UseFormSetError } from "react-hook-form";

/**
 * React Query hooks for supplier management
 */

// Query keys
export const supplierKeys = {
    all: ["suppliers"] as const,
    lists: () => [...supplierKeys.all, "list"] as const,
    list: (params: GetSuppliersFromPaginationDto) =>
        [...supplierKeys.lists(), params] as const,
    details: () => [...supplierKeys.all, "detail"] as const,
    detail: (id: string) => [...supplierKeys.details(), id] as const,
    dropdown: () => [...supplierKeys.all, "dropdown"] as const,
    dropdownList: (params: GetSuppliersFromDropdownDto) =>
        [...supplierKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch suppliers with pagination
 */
export function useSuppliers(params: GetSuppliersFromPaginationDto = {}) {
    return useQuery({
        queryKey: supplierKeys.list(params),
        queryFn: () => supplierApi.getAllSuppliers(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single supplier by ID
 */
export function useSupplier(id: string) {
    return useQuery({
        queryKey: supplierKeys.detail(id),
        queryFn: () => supplierApi.getSupplierById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new supplier
 */
export function useCreateSupplier<T extends FieldValues>(setError: UseFormSetError<T>) {
    const querySupplier = useQueryClient();

    return useMutation({
        mutationFn: supplierApi.createSupplier,
        onSuccess: () => {
            // Invalidate and refetch suppliers list
            void querySupplier.invalidateQueries({ queryKey: supplierKeys.lists() });
        },
        retry: false,
        onError: (error: AxiosError) => {
            const handled = applyApiValidationErrors<T>(error, setError, { log: false });
            if (!handled) {
                // no-op: non-validation errors can be surfaced via a toast elsewhere
            }
        }
    });
}

/**
 * Hook to update an existing supplier
 */
export function useUpdateSupplier<T extends FieldValues>(setError: UseFormSetError<T>) {
    const querySupplier = useQueryClient();

    return useMutation({
        mutationFn: supplierApi.updateSupplier,
        onSuccess: (data, variables) => {
            // Invalidate and refetch suppliers list
            void querySupplier.invalidateQueries({ queryKey: supplierKeys.lists() });
            // Update the specific supplier cache
            void querySupplier.invalidateQueries({
                queryKey: supplierKeys.detail(variables.id),
            });
        },
        retry: false,
        onError: (error: AxiosError) => {
            const handled = applyApiValidationErrors<T>(error, setError, { log: false });
            if (!handled) {
                // no-op: non-validation errors can be surfaced via a toast elsewhere
            }
        }
    });
}

/**
 * Hook to delete a supplier
 */
export function useDeleteSupplier() {
    const querySupplier = useQueryClient();

    return useMutation({
        mutationFn: supplierApi.deleteSupplier,
        onSuccess: () => {
            // Invalidate and refetch suppliers list
            void querySupplier.invalidateQueries({ queryKey: supplierKeys.lists() });
        },
    });
}

/**
 * Hook to fetch suppliers for dropdown with infinite loading
 */
export function useSuppliersForDropdownInfinite(params: Omit<GetSuppliersFromDropdownDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: supplierKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            supplierApi.getSuppliersForDropDown({ ...params, page: pageParam }),
        getNextPageParam: (lastPage) => {
            if (lastPage.success && lastPage.data) {
                const { number, totalPages } = lastPage.data;
                return number < totalPages - 1 ? number + 1 : undefined;
            }
            return undefined;
        },
        initialPageParam: 0,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}
