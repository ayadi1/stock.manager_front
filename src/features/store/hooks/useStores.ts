import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { storeApi } from "../services/store.api";
import type { GetStoresFromDropdownDto, GetStoresFromPaginationDto } from "../types/store.types";
import type { FieldValues, UseFormSetError } from "react-hook-form";
import type { AxiosError } from "axios";
import { applyApiValidationErrors } from "@/core";

/**
 * React Query hooks for store management
 */

// Query keys
export const storeKeys = {
    all: ["stores"] as const,
    lists: () => [...storeKeys.all, "list"] as const,
    list: (params: GetStoresFromPaginationDto) =>
        [...storeKeys.lists(), params] as const,
    details: () => [...storeKeys.all, "detail"] as const,
    detail: (id: string) => [...storeKeys.details(), id] as const,
    dropdown: () => [...storeKeys.all, "dropdown"] as const,
    dropdownList: (params: GetStoresFromDropdownDto) =>
        [...storeKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch stores with pagination
 */
export function useStores(params: GetStoresFromPaginationDto = {}) {
    return useQuery({
        queryKey: storeKeys.list(params),
        queryFn: () => storeApi.getAllStores(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single store by ID
 */
export function useStore(id: string) {
    return useQuery({
        queryKey: storeKeys.detail(id),
        queryFn: () => storeApi.getStoreById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new store
 */
export function useCreateStore<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: storeApi.createStore,
        onSuccess: () => {
            // Invalidate and refetch stores list
            void queryClient.invalidateQueries({ queryKey: storeKeys.lists() });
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
 * Hook to update an existing store
 */
export function useUpdateStore<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: storeApi.updateStore,
        onSuccess: (data, variables) => {
            // Invalidate and refetch stores list
            void queryClient.invalidateQueries({ queryKey: storeKeys.lists() });
            // Update the specific store cache
            void queryClient.invalidateQueries({
                queryKey: storeKeys.detail(variables.id),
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
 * Hook to delete a store
 */
export function useDeleteStore() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: storeApi.deleteStore,
        onSuccess: () => {
            // Invalidate and refetch stores list
            void queryClient.invalidateQueries({ queryKey: storeKeys.lists() });
        },
    });
}

/**
 * Hook to fetch stores for dropdown with infinite loading
 */
export function useStoresForDropdownInfinite(params: Omit<GetStoresFromDropdownDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: storeKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            storeApi.getStoresForDropDown({ ...params, page: pageParam }),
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
