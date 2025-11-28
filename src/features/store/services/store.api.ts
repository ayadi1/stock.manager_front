import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CreateStoreRequestDto, GetStoresFromDropdownDto, GetStoresFromPaginationDto, StoreByIdResponseDto, StoreFromDropdownDto, StoreFromPaginationDto, UpdateStoreRequestDto, UpdateStoreResponseDto } from "../types/store.types";

/**
 * Store API service
 *
 * This service provides all store-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */

export const storeApi = {
    /**
     * Create a new store
     */
    createStore: async (
        data: CreateStoreRequestDto
    ): Promise<ApiResponse<UpdateStoreResponseDto>> => {
        return apiRequest.post<UpdateStoreResponseDto>("/stores", data);
    },

    /**
     * Get store by ID
     */
    getStoreById: async (
        id: string
    ): Promise<ApiResponse<StoreByIdResponseDto>> => {
        return apiRequest.get<StoreByIdResponseDto>(`/stores/${id}`);
    },

    /**
     * Update an existing store
     */
    updateStore: async (
        data: UpdateStoreRequestDto
    ): Promise<ApiResponse<UpdateStoreResponseDto>> => {
        return apiRequest.put<UpdateStoreResponseDto>("/stores", data);
    },

    /**
     * Delete a store by ID
     */
    deleteStore: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/stores/${id}`);
    },

    /**
     * Get all stores with pagination
     */
    getAllStores: async (
        params: GetStoresFromPaginationDto = {}
    ): Promise<ApiResponse<PageResponse<StoreFromPaginationDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/stores?${queryString}` : "/stores";

        return apiRequest.get<PageResponse<StoreFromPaginationDto>>(endpoint);
    },
    /**
     * Get stores for dropdown selection
     */
    getStoresForDropDown: async (
        params: GetStoresFromDropdownDto = {}
    ): Promise<ApiResponse<PageResponse<StoreFromDropdownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/stores/dropdown?${queryString}` : "/stores/dropdown";

        return apiRequest.get<PageResponse<StoreFromDropdownDto>>(endpoint);
    }
};
