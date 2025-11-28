import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CreateUserRequestDto, GetUsersFromDropDownRequestDto, GetUsersFromPaginationRequestDto, UserByIdResponseDto, UpdateUserRequestDto, UpdateUserResponseDto, UsersFromPaginationResponseDto, UsersFromDropDownResponseDto, UpdateUserPermissionsDto, UpdateUserPasswordRequestDto } from "../types/user.types";

/**
 * User API service
 *
 * This service provides all user-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */

export const userApi = {
    /**
     * Create a new user
     */
    createUser: async (
        data: CreateUserRequestDto
    ): Promise<ApiResponse<UpdateUserResponseDto>> => {
        return apiRequest.post<UpdateUserResponseDto>("/users", data);
    },

    /**
     * Get user by ID
     */
    getUserById: async (
        id: string
    ): Promise<ApiResponse<UserByIdResponseDto>> => {
        return apiRequest.get<UserByIdResponseDto>(`/users/${id}`);
    },

    /**
     * Update an existing user
     */
    updateUser: async (
        data: UpdateUserRequestDto
    ): Promise<ApiResponse<UpdateUserResponseDto>> => {
        return apiRequest.put<UpdateUserResponseDto>("/users", data);
    },

    /**
     * Delete a user by ID
     */
    deleteUser: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/users/${id}`);
    },

    /**
     * Get all users with pagination
     */
    getAllUsers: async (
        params: GetUsersFromPaginationRequestDto = {}
    ): Promise<ApiResponse<PageResponse<UsersFromPaginationResponseDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/users?${queryString}` : "/users";

        return apiRequest.get<PageResponse<UsersFromPaginationResponseDto>>(endpoint);
    },
    /**
     * Get users for dropdown selection
     */
    getUsersForDropDown: async (
        params: GetUsersFromDropDownRequestDto = {}
    ): Promise<ApiResponse<PageResponse<UsersFromDropDownResponseDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/users/dropdown?${queryString}` : "/users/dropdown";

        return apiRequest.get<PageResponse<UsersFromDropDownResponseDto>>(endpoint);
    },
    /**
     * Update user permissions
     */
    updateUserPermissions: async (data: UpdateUserPermissionsDto): Promise<ApiResponse<UpdateUserResponseDto>> => {
        return apiRequest.put<UpdateUserResponseDto>(`/users/permissions`, { ...data });
    },
    /**
     * Update user password
     */
    updateUserPassword: async (data: UpdateUserPasswordRequestDto): Promise<ApiResponse<UpdateUserResponseDto>> => {
        return apiRequest.put<UpdateUserResponseDto>(`/users/password`, { ...data });
    },
    /**
     * Toggle user active status
     */
    toggleUser: async (id: string, isActive: boolean): Promise<ApiResponse<UpdateUserResponseDto>> => {
        return apiRequest.put<UpdateUserResponseDto>(`/users/${id}/toggle?isActive=${isActive}`);
    }
};
