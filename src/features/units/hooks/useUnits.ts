import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { unitApi } from "../services/unit.api";
import type { GetUnitsFromPaginationRequestDto, GetUnitsFromDropDownRequestDto } from "../types/unit.types";
import type { FieldValues, UseFormSetError } from "react-hook-form";
import type { AxiosError } from "axios";
import { applyApiValidationErrors } from "@/core";

/**
 * React Query hooks for unit management
 */

// Query keys
export const unitKeys = {
    all: ["units"] as const,
    lists: () => [...unitKeys.all, "list"] as const,
    list: (params: GetUnitsFromPaginationRequestDto) =>
        [...unitKeys.lists(), params] as const,
    details: () => [...unitKeys.all, "detail"] as const,
    detail: (id: string) => [...unitKeys.details(), id] as const,
    dropdown: () => [...unitKeys.all, "dropdown"] as const,
    dropdownList: (params: GetUnitsFromDropDownRequestDto) =>
        [...unitKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch units with pagination
 */
export function useUnits(params: GetUnitsFromPaginationRequestDto = {}) {
    return useQuery({
        queryKey: unitKeys.list(params),
        queryFn: () => unitApi.getAllUnits(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single unit by ID
 */
export function useUnit(id: string) {
    return useQuery({
        queryKey: unitKeys.detail(id),
        queryFn: () => unitApi.getUnitById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new unit
 */
export function useCreateUnit<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: unitApi.createUnit,
        onSuccess: () => {
            // Invalidate and refetch units list
            void queryClient.invalidateQueries({ queryKey: unitKeys.lists() });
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
 * Hook to update an existing unit
 */
export function useUpdateUnit<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: unitApi.updateUnit,
        onSuccess: (data, variables) => {
            // Invalidate and refetch units list
            void queryClient.invalidateQueries({ queryKey: unitKeys.lists() });
            // Update the specific unit cache
            void queryClient.invalidateQueries({
                queryKey: unitKeys.detail(variables.id),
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
 * Hook to delete a unit
 */
export function useDeleteUnit() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: unitApi.deleteUnit,
        onSuccess: () => {
            // Invalidate and refetch units list
            void queryClient.invalidateQueries({ queryKey: unitKeys.lists() });
        },
    });
}

/**
 * Hook to fetch units for dropdown with infinite loading
 */
export function useUnitsForDropdownInfinite(params: Omit<GetUnitsFromDropDownRequestDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: unitKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            unitApi.getUnitsForDropDown({ ...params, page: pageParam }),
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
