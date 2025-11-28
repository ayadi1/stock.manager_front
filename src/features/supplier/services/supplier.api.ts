import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CreateSupplierRequestDto, GetSuppliersFromDropdownDto, GetSuppliersFromPaginationDto, SupplierByIdResponseDto, SupplierFromDropdownDto, SupplierFromPaginationDto, UpdateSupplierRequestDto, UpdateSupplierResponseDto } from "../types/supplier.types";

/**
 * Supplier API service
 *
 * This service provides all supplier-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */

export const supplierApi = {
    /**
     * Create a new supplier
     */
    createSupplier: async (
        data: CreateSupplierRequestDto
    ): Promise<ApiResponse<UpdateSupplierResponseDto>> => {
        return apiRequest.post<UpdateSupplierResponseDto>("/suppliers", data);
    },

    /**
     * Get supplier by ID
     */
    getSupplierById: async (
        id: string
    ): Promise<ApiResponse<SupplierByIdResponseDto>> => {
        return apiRequest.get<SupplierByIdResponseDto>(`/suppliers/${id}`);
    },

    /**
     * Update an existing supplier
     */
    updateSupplier: async (
        data: UpdateSupplierRequestDto
    ): Promise<ApiResponse<UpdateSupplierResponseDto>> => {
        return apiRequest.put<UpdateSupplierResponseDto>("/suppliers", data);
    },

    /**
     * Delete a supplier by ID
     */
    deleteSupplier: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/suppliers/${id}`);
    },

    /**
     * Get all suppliers with pagination
     */
    getAllSuppliers: async (
        params: GetSuppliersFromPaginationDto = {}
    ): Promise<ApiResponse<PageResponse<SupplierFromPaginationDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/suppliers?${queryString}` : "/suppliers";

        return apiRequest.get<PageResponse<SupplierFromPaginationDto>>(endpoint);
    },
    /**
     * Get suppliers for dropdown selection
     */
    getSuppliersForDropDown: async (
        params: GetSuppliersFromDropdownDto = {}
    ): Promise<ApiResponse<PageResponse<SupplierFromDropdownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/suppliers/dropdown?${queryString}` : "/suppliers/dropdown";

        return apiRequest.get<PageResponse<SupplierFromDropdownDto>>(endpoint);
    }
};
