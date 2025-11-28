import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CommandByIdResponseDto, CommandFromDropdownDto, CommandFromPaginationDto, CreateCommandRequestDto, GetCommandsFromDropdownDto, GetCommandsFromPaginationDto, UpdateCommandRequestDto, UpdateCommandResponseDto } from "../types/command.types";

/**
 * Command API service
 *
 * This service provides all command-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */
export const commandApi = {
    /**
     * Create a new command
     */
    createCommand: async (
        data: CreateCommandRequestDto
    ): Promise<ApiResponse<UpdateCommandResponseDto>> => {
        return apiRequest.post<UpdateCommandResponseDto>("/commands", data);
    },

    /**
     * Get command by ID
     */
    getCommandById: async (
        id: string
    ): Promise<ApiResponse<CommandByIdResponseDto>> => {
        return apiRequest.get<CommandByIdResponseDto>(`/commands/${id}`);
    },

    /**
     * Update an existing command
     */
    updateCommand: async (
        data: UpdateCommandRequestDto
    ): Promise<ApiResponse<UpdateCommandResponseDto>> => {
        return apiRequest.put<UpdateCommandResponseDto>("/commands", data);
    },

    /**
     * Delete a command by ID
     */
    deleteCommand: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/commands/${id}`);
    },

    /**
     * Get all commands with pagination
     */
    getAllCommands: async (
        params: GetCommandsFromPaginationDto = {}
    ): Promise<ApiResponse<PageResponse<CommandFromPaginationDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/commands?${queryString}` : "/commands";

        return apiRequest.get<PageResponse<CommandFromPaginationDto>>(endpoint);
    },
    /**
     * Get commands for dropdown selection
     */
    getCommandsForDropDown: async (
        params: GetCommandsFromDropdownDto = {}
    ): Promise<ApiResponse<PageResponse<CommandFromDropdownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/commands/dropdown?${queryString}` : "/commands/dropdown";

        return apiRequest.get<PageResponse<CommandFromDropdownDto>>(endpoint);
    }
};
