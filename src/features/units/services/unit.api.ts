import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CreateUnitRequestDto, GetUnitsFromDropDownRequestDto, GetUnitsFromPaginationRequestDto, UnitByIdResponseDto, UnitFromPaginationDto, UnitsFromDropDownDto, UpdateUnitRequestDto, UpdateUnitResponseDto } from "../types/unit.types";

/**
 * Unit API service
 *
 * This service provides all unit-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */

export const unitApi = {
    /**
     * Create a new unit
     */
    createUnit: async (
        data: CreateUnitRequestDto
    ): Promise<ApiResponse<UpdateUnitResponseDto>> => {
        return apiRequest.post<UpdateUnitResponseDto>("/units", data);
    },

    /**
     * Get unit by ID
     */
    getUnitById: async (
        id: string
    ): Promise<ApiResponse<UnitByIdResponseDto>> => {
        return apiRequest.get<UnitByIdResponseDto>(`/units/${id}`);
    },

    /**
     * Update an existing unit
     */
    updateUnit: async (
        data: UpdateUnitRequestDto
    ): Promise<ApiResponse<UpdateUnitResponseDto>> => {
        return apiRequest.put<UpdateUnitResponseDto>("/units", data);
    },

    /**
     * Delete a unit by ID
     */
    deleteUnit: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/units/${id}`);
    },

    /**
     * Get all units with pagination
     */
    getAllUnits: async (
        params: GetUnitsFromPaginationRequestDto = {}
    ): Promise<ApiResponse<PageResponse<UnitFromPaginationDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/units?${queryString}` : "/units";

        return apiRequest.get<PageResponse<UnitFromPaginationDto>>(endpoint);
    },
    /**
     * Get units for dropdown selection
     */
    getUnitsForDropDown: async (
        params: GetUnitsFromDropDownRequestDto = {}
    ): Promise<ApiResponse<PageResponse<UnitsFromDropDownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/units/dropdown?${queryString}` : "/units/dropdown";

        return apiRequest.get<PageResponse<UnitsFromDropDownDto>>(endpoint);
    }
};
