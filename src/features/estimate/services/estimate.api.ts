import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CreateEstimateRequestDto, EstimateByIdResponseDto, EstimateFromDropdownDto, EstimateFromPaginationDto, GetEstimatesFromDropdownDto, GetEstimatesFromPaginationDto, UpdateEstimateRequestDto, UpdateEstimateResponseDto, ValidateEstimateRequestDto } from "../types/estimate.types";
import type { UpdateBillResponseDto } from "@/features/bill";

/**
 * Estimate API service
 *
 * This service provides all estimate-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */
export const estimateApi = {
    /**
     * Create a new estimate
     */
    createEstimate: async (
        data: CreateEstimateRequestDto
    ): Promise<ApiResponse<UpdateEstimateResponseDto>> => {
        return apiRequest.post<UpdateEstimateResponseDto>("/estimates", data);
    },

    /**
     * Get estimate by ID
     */
    getEstimateById: async (
        id: string
    ): Promise<ApiResponse<EstimateByIdResponseDto>> => {
        return apiRequest.get<EstimateByIdResponseDto>(`/estimates/${id}`);
    },

    /**
     * Update an existing estimate
     */
    updateEstimate: async (
        data: UpdateEstimateRequestDto
    ): Promise<ApiResponse<UpdateEstimateResponseDto>> => {
        return apiRequest.put<UpdateEstimateResponseDto>("/estimates", data);
    },

    /**
     * Delete a estimate by ID
     */
    deleteEstimate: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/estimates/${id}`);
    },

    /**
     * Get all estimates with pagination
     */
    getAllEstimates: async (
        params: GetEstimatesFromPaginationDto = {}
    ): Promise<ApiResponse<PageResponse<EstimateFromPaginationDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/estimates?${queryString}` : "/estimates";

        return apiRequest.get<PageResponse<EstimateFromPaginationDto>>(endpoint);
    },
    /**
     * Get estimates for dropdown selection
     */
    getEstimatesForDropDown: async (
        params: GetEstimatesFromDropdownDto = {}
    ): Promise<ApiResponse<PageResponse<EstimateFromDropdownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/estimates/dropdown?${queryString}` : "/estimates/dropdown";

        return apiRequest.get<PageResponse<EstimateFromDropdownDto>>(endpoint);
    },
    /**
     * Download estimates as PDF
     */
    downloadEstimatePdf: async (id: string): Promise<Blob> => {
        return apiRequest.getBlob(`/estimates/${id}/pdf`, {
            responseType: "blob"
        });
    },
    /**
     * Convert estimate to bill
     */
    toBill: async (id: string): Promise<ApiResponse<UpdateBillResponseDto>> => {
        return apiRequest.post<UpdateBillResponseDto>(`/estimates/${id}/to-bill`);
    },
    /**
     * Validate estimate
     */
    validateEstimate: async (body: ValidateEstimateRequestDto): Promise<ApiResponse<UpdateEstimateResponseDto>> => {
        return apiRequest.post<UpdateEstimateResponseDto>(`/estimates/validate`, body);
    }
};
