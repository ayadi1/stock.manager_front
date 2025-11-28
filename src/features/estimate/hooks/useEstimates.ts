import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import type { GetEstimatesFromDropdownDto, GetEstimatesFromPaginationDto } from "../types/estimate.types";
import type { FieldValues, UseFormSetError } from "react-hook-form";
import type { AxiosError } from "axios";
import { applyApiValidationErrors } from "@/core";
import { estimateApi } from "../services/estimate.api";

/**
 * React Query hooks for estimate management
 */

// Query keys
export const estimateKeys = {
    all: ["estimates"] as const,
    lists: () => [...estimateKeys.all, "list"] as const,
    list: (params: GetEstimatesFromPaginationDto) =>
        [...estimateKeys.lists(), params] as const,
    details: () => [...estimateKeys.all, "detail"] as const,
    detail: (id: string) => [...estimateKeys.details(), id] as const,
    dropdown: () => [...estimateKeys.all, "dropdown"] as const,
    dropdownList: (params: GetEstimatesFromDropdownDto) =>
        [...estimateKeys.dropdown(), params] as const,
};

/**
 * Hook to fetch estimates with pagination
 */
export function useEstimates(params: GetEstimatesFromPaginationDto = {}) {
    return useQuery({
        queryKey: estimateKeys.list(params),
        queryFn: () => estimateApi.getAllEstimates(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to fetch a single estimate by ID
 */
export function useEstimate(id: string) {
    return useQuery({
        queryKey: estimateKeys.detail(id),
        queryFn: () => estimateApi.getEstimateById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook to create a new estimate
 */
export function useCreateEstimate<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: estimateApi.createEstimate,
        onSuccess: () => {
            // Invalidate and refetch estimates list
            void queryClient.invalidateQueries({ queryKey: estimateKeys.lists() });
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
 * Hook to update an existing estimate
 */
export function useUpdateEstimate<T extends FieldValues>(setError: UseFormSetError<T>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: estimateApi.updateEstimate,
        onSuccess: (data, variables) => {
            // Invalidate and refetch estimates list
            void queryClient.invalidateQueries({ queryKey: estimateKeys.lists() });
            // Update the specific estimate cache
            void queryClient.invalidateQueries({
                queryKey: estimateKeys.detail(variables.id),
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
 * Hook to delete a estimate
 */
export function useDeleteEstimate() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: estimateApi.deleteEstimate,
        onSuccess: () => {
            // Invalidate and refetch estimates list
            void queryClient.invalidateQueries({ queryKey: estimateKeys.lists() });
        },
    });
}

/**
 * Hook to fetch estimates for dropdown with infinite loading
 */
export function useEstimatesForDropdownInfinite(params: Omit<GetEstimatesFromDropdownDto, 'page'> = {}) {
    return useInfiniteQuery({
        queryKey: estimateKeys.dropdownList(params),
        queryFn: ({ pageParam = 0 }) =>
            estimateApi.getEstimatesForDropDown({ ...params, page: pageParam }),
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
 * Hook to download estimate PDF
 */
export function useDownloadEstimatePdf() {
    return useMutation({
        mutationFn: async (id: string) => {
            const response = await estimateApi.downloadEstimatePdf(id);

            if (response) {
                // Create a blob URL and trigger download
                const url = window.URL.createObjectURL(response);
                const link = document.createElement('a');
                link.href = url;
                link.download = `estimate_${id}.pdf`;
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
 * Hook to convert estimate to bill
 */
export function useConvertEstimateToBill() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: estimateApi.toBill,
        onSuccess: () => {
            // Invalidate and refetch estimates list
            void queryClient.invalidateQueries({ queryKey: estimateKeys.lists() });
        },
    });
}


/**
 * Validate estimate
 */
export function useValidateEstimate() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: estimateApi.validateEstimate,
        retry: false,
        onSuccess: (variables) => {
            // Invalidate and refetch estimates list
            void queryClient.invalidateQueries({ queryKey: estimateKeys.lists() });
            // Update the specific estimate cache
            void queryClient.invalidateQueries({
                queryKey: estimateKeys.detail(variables.data?.id ?? ""),
            });
        },
    });
}