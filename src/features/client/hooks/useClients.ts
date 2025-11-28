import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { clientApi } from "../services/client.api";
import type { GetClientsFromDropdownDto, GetClientsFromPaginationDto } from "../types/client.types";
import type { AxiosError } from "axios";
import { applyApiValidationErrors } from "@/core";
import type { FieldValues, UseFormSetError } from "react-hook-form";

/**
 * React Query hooks for client management
 */

// Query keys
export const clientKeys = {
    all: ["clients"] as const,
    lists: () => [...clientKeys.all, "list"] as const,
    list: (params: GetClientsFromPaginationDto) =>
        [...clientKeys.lists(), params] as const,
    details: () => [...clientKeys.all, "detail"] as const,
    detail: (id: string) => [...clientKeys.details(), id] as const,
    dropdown: () => [...clientKeys.all, "dropdown"] as const,
    dropdownList: (params: GetClientsFromDropdownDto) =>
        [...clientKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch clients with pagination
 */
export function useClients(params: GetClientsFromPaginationDto = {}) {
    return useQuery({
        queryKey: clientKeys.list(params),
        queryFn: () => clientApi.getAllClients(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single client by ID
 */
export function useClient(id: string) {
    return useQuery({
        queryKey: clientKeys.detail(id),
        queryFn: () => clientApi.getClientById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new client
 */
export function useCreateClient<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: clientApi.createClient,
        onSuccess: () => {
            // Invalidate and refetch clients list
            void queryClient.invalidateQueries({ queryKey: clientKeys.lists() });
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
 * Hook to update an existing client
 */
export function useUpdateClient<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: clientApi.updateClient,
        onSuccess: (data, variables) => {
            // Invalidate and refetch clients list
            void queryClient.invalidateQueries({ queryKey: clientKeys.lists() });
            // Update the specific client cache
            void queryClient.invalidateQueries({
                queryKey: clientKeys.detail(variables.id),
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
 * Hook to delete a client
 */
export function useDeleteClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: clientApi.deleteClient,
        onSuccess: () => {
            // Invalidate and refetch clients list
            void queryClient.invalidateQueries({ queryKey: clientKeys.lists() });
        },
    });
}

/**
 * Hook to fetch clients for dropdown with infinite loading
 */
export function useClientsForDropdownInfinite(params: Omit<GetClientsFromDropdownDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: clientKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            clientApi.getClientsForDropDown({ ...params, page: pageParam }),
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
