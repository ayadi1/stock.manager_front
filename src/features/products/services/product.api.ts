import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { CreateProductRequestDto, GetProductsFromDropDownRequest, GetProductsFromPaginationRequest, ProductByIdResponse, ProductsFromDropDownDto, ProductsFromPaginationResponse, UpdateProductRequestDto, UpdateProductResponse } from "../types/product.types";

/**
 * Product API service
 *
 * This service provides all product-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */
export const productApi = {
    /**
     * Create a new product
     */
    createProduct: async (
        data: CreateProductRequestDto
    ): Promise<ApiResponse<UpdateProductResponse>> => {
        return apiRequest.post<UpdateProductResponse>("/products", data);
    },

    /**
     * Get product by ID
     */
    getProductById: async (
        id: string
    ): Promise<ApiResponse<ProductByIdResponse>> => {
        return apiRequest.get<ProductByIdResponse>(`/products/${id}`);
    },

    /**
     * Update an existing product
     */
    updateProduct: async (
        data: UpdateProductRequestDto
    ): Promise<ApiResponse<UpdateProductResponse>> => {
        return apiRequest.put<UpdateProductResponse>("/products", data);
    },

    /**
     * Delete a product by ID
     */
    deleteProduct: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/products/${id}`);
    },

    /**
     * Get all products with pagination
     */
    getAllProducts: async (
        params: GetProductsFromPaginationRequest = {}
    ): Promise<ApiResponse<PageResponse<ProductsFromPaginationResponse>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/products?${queryString}` : "/products";

        return apiRequest.get<PageResponse<ProductsFromPaginationResponse>>(endpoint);
    },

    /**
     * Get products for dropdown selection
     */
    getProductsForDropDown: async (
        params: GetProductsFromDropDownRequest = {}
    ): Promise<ApiResponse<PageResponse<ProductsFromDropDownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/products/dropdown?${queryString}` : "/products/dropdown";

        return apiRequest.get<PageResponse<ProductsFromDropDownDto>>(endpoint);
    },
};
