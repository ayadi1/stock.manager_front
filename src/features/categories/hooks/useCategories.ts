import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { categoryApi } from "../services/category.api";
import type {
    CreateCategoryRequest,
    UpdateCategoryRequest,
    GetCategoriesFromPaginationRequest,
    GetCategoriesFromDropDownRequest,
} from "../types/category.types";
import type { FieldValues, UseFormSetError } from "react-hook-form";
import type { AxiosError } from "axios";
import { applyApiValidationErrors } from "@/core";

/**
 * Query keys for category-related queries
 */
export const categoryQueryKeys = {
    all: ["categories"] as const,
    lists: () => [...categoryQueryKeys.all, "list"] as const,
    list: (params: GetCategoriesFromPaginationRequest) =>
        [...categoryQueryKeys.lists(), params] as const,
    details: () => [...categoryQueryKeys.all, "detail"] as const,
    detail: (id: string) => [...categoryQueryKeys.details(), id] as const,
    dropdown: () => [...categoryQueryKeys.all, "dropdown"] as const,
    dropdownList: (params: GetCategoriesFromDropDownRequest) =>
        [...categoryQueryKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch all categories with pagination
 */
export function useCategories(params: GetCategoriesFromPaginationRequest = {}) {
    return useQuery({
        queryKey: categoryQueryKeys.list(params),
        queryFn: () => categoryApi.getAllCategories(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single category by ID
 */
export function useCategory(id: string) {
    return useQuery({
        queryKey: categoryQueryKeys.detail(id),
        queryFn: () => categoryApi.getCategoryById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new category
 */
export function useCreateCategory<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateCategoryRequest) => categoryApi.createCategory(data),
        onSuccess: () => {
            // Invalidate and refetch categories lists
            void queryClient.invalidateQueries({
                queryKey: categoryQueryKeys.lists(),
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
 * Hook to update an existing category
 */
export function useUpdateCategory<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: UpdateCategoryRequest) =>
            categoryApi.updateCategory(data),
        onSuccess: (_, variables) => {
            // Invalidate the specific category and lists
            void queryClient.invalidateQueries({
                queryKey: categoryQueryKeys.detail(variables.id),
            });
            void queryClient.invalidateQueries({
                queryKey: categoryQueryKeys.lists(),
            });
        },
        retry: false,
        onError: (error: AxiosError) => {
            const handled = applyApiValidationErrors<T>(error, setError, { log: false });
            if (!handled) {
                // non-validation errors can be handled by a global error boundary/toast
            }
        },
    });
}

/**
 * Hook to delete a category
 */
export function useDeleteCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => categoryApi.deleteCategory(id),
        onSuccess: (_, id) => {
            // Remove the category from cache and invalidate lists
            queryClient.removeQueries({
                queryKey: categoryQueryKeys.detail(id),
            });
            void queryClient.invalidateQueries({
                queryKey: categoryQueryKeys.lists(),
            });
        },
    });
}

/**
 * Hook to fetch categories for dropdown with infinite loading
 */
export function useCategoriesForDropdownInfinite(params: Omit<GetCategoriesFromDropDownRequest, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: categoryQueryKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            categoryApi.getCategoriesForDropdown({ ...params, page: pageParam }),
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
