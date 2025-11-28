import { applyApiValidationErrors } from "@/core";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { FieldValues, UseFormSetError } from "react-hook-form";
import { billApi } from "../services/bill.api";
import type { GetBillsFromDropdownDto, GetBillsFromPaginationDto } from "../types/bill.types";

/**
 * React Query hooks for bill management
 */

// Query keys
export const billKeys = {
    all: ["bills"] as const,
    lists: () => [...billKeys.all, "list"] as const,
    list: (params: GetBillsFromPaginationDto) =>
        [...billKeys.lists(), params] as const,
    details: () => [...billKeys.all, "detail"] as const,
    detail: (id: string) => [...billKeys.details(), id] as const,
    dropdown: () => [...billKeys.all, "dropdown"] as const,
    dropdownList: (params: GetBillsFromDropdownDto) =>
        [...billKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch bills with pagination
 */
export function useBills(params: GetBillsFromPaginationDto = {}) {
    return useQuery({
        queryKey: billKeys.list(params),
        queryFn: () => billApi.getAllBills(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single bill by ID
 */
export function useBill(id: string) {
    return useQuery({
        queryKey: billKeys.detail(id),
        queryFn: () => billApi.getBillById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new bill
 */
export function useCreateBill<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: billApi.createBill,
        onSuccess: () => {
            // Invalidate and refetch bills list
            void queryClient.invalidateQueries({ queryKey: billKeys.lists() });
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
 * Hook to update an existing bill
 */
export function useUpdateBill<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: billApi.updateBill,
        onSuccess: (data, variables) => {
            // Invalidate and refetch bills list
            void queryClient.invalidateQueries({ queryKey: billKeys.lists() });
            // Update the specific bill cache
            void queryClient.invalidateQueries({
                queryKey: billKeys.detail(variables.id),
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
 * Hook to delete a bill
 */
export function useDeleteBill() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: billApi.deleteBill,
        onSuccess: () => {
            // Invalidate and refetch bills list
            void queryClient.invalidateQueries({ queryKey: billKeys.lists() });
        },
    });
}

/**
 * Hook to fetch bills for dropdown with infinite loading
 */
export function useBillsForDropdownInfinite(params: Omit<GetBillsFromDropdownDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: billKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            billApi.getBillsForDropDown({ ...params, page: pageParam }),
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
 * Hook to download bill PDF
 */
export function useDownloadBillPdf() {
    return useMutation({
        mutationFn: async (id: string) => {
            const response = await billApi.downloadBillPdf(id);

            if (response) {
                // Create a blob URL and trigger download
                const url = window.URL.createObjectURL(response);
                const link = document.createElement('a');
                link.href = url;
                link.download = `bill_${id}.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            }

            return response;
        },
    });
}

/**
 * Hook to update bill status
 */
export function useUpdateBillStatus() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: billApi.updateBillStatus,
        onSuccess: (_, variables) => {
            // Invalidate and refetch bills list
            void queryClient.invalidateQueries({ queryKey: billKeys.lists() });
            // Update the specific bill cache
            void queryClient.invalidateQueries({
                queryKey: billKeys.detail(variables.id),
            });
        },
        retry: false,
    });
}
