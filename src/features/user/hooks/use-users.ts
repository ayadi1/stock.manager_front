import { applyApiValidationErrors } from "@/core";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { FieldValues, UseFormSetError } from "react-hook-form";
import { userApi } from "../services/user.api";
import type { GetUsersFromDropDownRequestDto, GetUsersFromPaginationRequestDto } from "../types/user.types";

/**
 * React Query hooks for user management
 */

// Query keys
export const userKeys = {
    all: ["users"] as const,
    lists: () => [...userKeys.all, "list"] as const,
    list: (params: GetUsersFromPaginationRequestDto) =>
        [...userKeys.lists(), params] as const,
    details: () => [...userKeys.all, "detail"] as const,
    detail: (id: string) => [...userKeys.details(), id] as const,
    dropdown: () => [...userKeys.all, "dropdown"] as const,
    dropdownList: (params: GetUsersFromDropDownRequestDto) =>
        [...userKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch users with pagination
 */
export function useUsers(params: GetUsersFromPaginationRequestDto = {}) {
    return useQuery({
        queryKey: userKeys.list(params),
        queryFn: () => userApi.getAllUsers(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single user by ID
 */
export function useUser(id: string, isEnabled = true) {
    return useQuery({
        queryKey: userKeys.detail(id),
        queryFn: () => userApi.getUserById(id),
        enabled: isEnabled && !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new user
 */
export function useCreateUser<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: userApi.createUser,
        onSuccess: () => {
            // Invalidate and refetch users list
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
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
 * Hook to update an existing user
 */
export function useUpdateUser<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: userApi.updateUser,
        onSuccess: (data, variables) => {
            // Invalidate and refetch users list
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
            // Update the specific user cache
            void queryClient.invalidateQueries({
                queryKey: userKeys.detail(variables.id),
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
 * Hook to delete a user
 */
export function useDeleteUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: userApi.deleteUser,
        onSuccess: () => {
            // Invalidate and refetch users list
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
        },
    });
}

/**
 * Hook to update user permissions
 */
export function useUpdateUserPermissions() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: userApi.updateUserPermissions,
        onSuccess: (data, variables) => {
            // Invalidate and refetch users list
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
            // Update the specific user cache
            void queryClient.invalidateQueries({
                queryKey: userKeys.detail(variables.id),
            });
        },
    });
}

/**
 * Hook to fetch users for dropdown with infinite loading
 */
export function useUsersForDropdownInfinite(params: Omit<GetUsersFromDropDownRequestDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: userKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            userApi.getUsersForDropDown({ ...params, page: pageParam }),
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

/**
 * Hook to update user password
 */
export function useUpdateUserPassword<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: userApi.updateUserPassword,
        onSuccess: (data, variables) => {
            // Invalidate and refetch users list
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
            // Update the specific user cache
            void queryClient.invalidateQueries({
                queryKey: userKeys.detail(variables.id),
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
 * Hook to toggle user active status
 */
export function useToggleUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
            userApi.toggleUser(id, isActive),
        onSuccess: (data, variables) => {
            // Invalidate and refetch users list
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
            // Update the specific user cache
            void queryClient.invalidateQueries({
                queryKey: userKeys.detail(variables.id),
            });
        },
    });
}