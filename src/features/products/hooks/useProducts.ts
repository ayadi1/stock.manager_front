import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { productApi } from "../services/product.api";
import type { GetProductsFromPaginationRequest, GetProductsFromDropDownRequest } from "../types/product.types";
import type { AxiosError } from "axios";
import { applyApiValidationErrors } from "@/core";
import type { FieldValues, UseFormSetError } from "react-hook-form";

/**
 * React Query hooks for product management
 */

// Query keys
export const productKeys = {
    all: ["products"] as const,
    lists: () => [...productKeys.all, "list"] as const,
    list: (params: GetProductsFromPaginationRequest) =>
        [...productKeys.lists(), params] as const,
    details: () => [...productKeys.all, "detail"] as const,
    detail: (id: string) => [...productKeys.details(), id] as const,
    dropdown: () => [...productKeys.all, "dropdown"] as const,
    dropdownList: (params: GetProductsFromDropDownRequest) =>
        [...productKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch products with pagination
 */
export function useProducts(params: GetProductsFromPaginationRequest = {}) {
    return useQuery({
        queryKey: productKeys.list(params),
        queryFn: () => productApi.getAllProducts(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single product by ID
 */
export function useProduct(id: string) {
    return useQuery({
        queryKey: productKeys.detail(id),
        queryFn: () => productApi.getProductById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new product
 */
export function useCreateProduct<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: productApi.createProduct,
        onSuccess: () => {
            // Invalidate and refetch products list
            void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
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
 * Hook to update an existing product
 */
export function useUpdateProduct<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: productApi.updateProduct,
        onSuccess: (data, variables) => {
            // Invalidate and refetch products list
            void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
            // Update the specific product cache
            void queryClient.invalidateQueries({
                queryKey: productKeys.detail(variables.id),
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
 * Hook to delete a product
 */
export function useDeleteProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: productApi.deleteProduct,
        onSuccess: () => {
            // Invalidate and refetch products list
            void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
        },
    });
}

/**
 * Hook to fetch products for dropdown with infinite loading
 */
export function useProductsForDropdownInfinite(params: Omit<GetProductsFromDropDownRequest, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: productKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            productApi.getProductsForDropDown({ ...params, page: pageParam }),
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
