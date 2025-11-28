import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type {
    CreateCategoryRequest,
    UpdateCategoryRequest,
    GetCategoriesFromPaginationRequest,
    CategoryByIdResponse,
    CategoriesFromPaginationResponse,
    UpdateCategoryResponse,
    GetCategoriesFromDropDownRequest,
    CategoriesFromDropDownDto,
} from "../types/category.types";

/**
 * Category API service
 *
 * This service provides all category-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */
export const categoryApi = {
    /**
     * Create a new category
     */
    createCategory: async (
        data: CreateCategoryRequest
    ): Promise<ApiResponse<UpdateCategoryResponse>> => {
        return apiRequest.post<UpdateCategoryResponse>("/categories", data);
    },

    /**
     * Get category by ID
     */
    getCategoryById: async (
        id: string
    ): Promise<ApiResponse<CategoryByIdResponse>> => {
        return apiRequest.get<CategoryByIdResponse>(`/categories/${id}`);
    },

    /**
     * Update an existing category
     */
    updateCategory: async (
        data: UpdateCategoryRequest
    ): Promise<ApiResponse<UpdateCategoryResponse>> => {
        return apiRequest.put<UpdateCategoryResponse>("/categories", data);
    },

    /**
     * Delete a category by ID
     */
    deleteCategory: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/categories/${id}`);
    },

    /**
     * Get all categories with pagination
     */
    getAllCategories: async (
        params: GetCategoriesFromPaginationRequest = {}
    ): Promise<ApiResponse<PageResponse<CategoriesFromPaginationResponse>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/categories?${queryString}` : "/categories";

        return apiRequest.get<PageResponse<CategoriesFromPaginationResponse>>(endpoint);
    },

    /**
     * Get categories for dropdown selection
     */
    getCategoriesForDropdown: async (
        params: GetCategoriesFromDropDownRequest = {}
    ): Promise<ApiResponse<PageResponse<CategoriesFromDropDownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/categories/dropdown?${queryString}` : "/categories/dropdown";

        return apiRequest.get<PageResponse<CategoriesFromDropDownDto>>(endpoint);
    },
};
