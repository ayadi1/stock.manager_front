import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import type { GetCommandsFromDropdownDto, GetCommandsFromPaginationDto } from "../types/command.types";
import { commandApi } from "../services/command.api";
import type { FieldValues, UseFormSetError } from "react-hook-form";
import { applyApiValidationErrors } from "@/core";
import type { AxiosError } from "axios";

/**
 * React Query hooks for command management
 */

// Query keys
export const commandKeys = {
    all: ["commands"] as const,
    lists: () => [...commandKeys.all, "list"] as const,
    list: (params: GetCommandsFromPaginationDto) =>
        [...commandKeys.lists(), params] as const,
    details: () => [...commandKeys.all, "detail"] as const,
    detail: (id: string) => [...commandKeys.details(), id] as const,
    dropdown: () => [...commandKeys.all, "dropdown"] as const,
    dropdownList: (params: GetCommandsFromDropdownDto) =>
        [...commandKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch commands with pagination
 */
export function useCommands(params: GetCommandsFromPaginationDto = {}) {
    return useQuery({
        queryKey: commandKeys.list(params),
        queryFn: () => commandApi.getAllCommands(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single command by ID
 */
export function useCommand(id: string) {
    return useQuery({
        queryKey: commandKeys.detail(id),
        queryFn: () => commandApi.getCommandById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new command
 */
export function useCreateCommand<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: commandApi.createCommand,
        onSuccess: () => {
            // Invalidate and refetch commands list
            void queryClient.invalidateQueries({ queryKey: commandKeys.lists() });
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
 * Hook to update an existing command
 */
export function useUpdateCommand<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: commandApi.updateCommand,
        onSuccess: (data, variables) => {
            // Invalidate and refetch commands list
            void queryClient.invalidateQueries({ queryKey: commandKeys.lists() });
            // Update the specific command cache
            void queryClient.invalidateQueries({
                queryKey: commandKeys.detail(variables.id),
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
 * Hook to delete a command
 */
export function useDeleteCommand() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: commandApi.deleteCommand,
        onSuccess: () => {
            // Invalidate and refetch commands list
            void queryClient.invalidateQueries({ queryKey: commandKeys.lists() });
        },
    });
}

/**
 * Hook to fetch commands for dropdown with infinite loading
 */
export function useCommandsForDropdownInfinite(params: Omit<GetCommandsFromDropdownDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: commandKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            commandApi.getCommandsForDropDown({ ...params, page: pageParam }),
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
