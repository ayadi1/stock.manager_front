import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CreateClientRequestDto, GetClientsFromDropdownDto, GetClientsFromPaginationDto, ClientByIdResponseDto, ClientFromDropdownDto, ClientFromPaginationDto, UpdateClientRequestDto, UpdateClientResponseDto } from "../types/client.types";

/**
 * Client API service
 *
 * This service provides all client-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */

export const clientApi = {
    /**
     * Create a new client
     */
    createClient: async (
        data: CreateClientRequestDto
    ): Promise<ApiResponse<UpdateClientResponseDto>> => {
        return apiRequest.post<UpdateClientResponseDto>("/clients", data);
    },

    /**
     * Get client by ID
     */
    getClientById: async (
        id: string
    ): Promise<ApiResponse<ClientByIdResponseDto>> => {
        return apiRequest.get<ClientByIdResponseDto>(`/clients/${id}`);
    },

    /**
     * Update an existing client
     */
    updateClient: async (
        data: UpdateClientRequestDto
    ): Promise<ApiResponse<UpdateClientResponseDto>> => {
        return apiRequest.put<UpdateClientResponseDto>("/clients", data);
    },

    /**
     * Delete a client by ID
     */
    deleteClient: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/clients/${id}`);
    },

    /**
     * Get all clients with pagination
     */
    getAllClients: async (
        params: GetClientsFromPaginationDto = {}
    ): Promise<ApiResponse<PageResponse<ClientFromPaginationDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/clients?${queryString}` : "/clients";

        return apiRequest.get<PageResponse<ClientFromPaginationDto>>(endpoint);
    },
    /**
     * Get clients for dropdown selection
     */
    getClientsForDropDown: async (
        params: GetClientsFromDropdownDto = {}
    ): Promise<ApiResponse<PageResponse<ClientFromDropdownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/clients/dropdown?${queryString}` : "/clients/dropdown";

        return apiRequest.get<PageResponse<ClientFromDropdownDto>>(endpoint);
    }
};
