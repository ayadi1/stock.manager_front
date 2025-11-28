import type { ApiResponse } from "@/core/types/api";
import axios, { type AxiosError, type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from "axios";
import { getSession } from "next-auth/react";

export const TENANT_HEADER = "X-Tenant";

/**
 * Generic Axios configuration for API requests
 * 
 * This module provides a configured Axios instance with NextAuth integration,
 * automatic token management, and request/response interceptors.
 * 
 * Usage examples:
 * 
 * // Direct usage with apiRequest wrapper
 * const response = await apiRequest.get<UserResponse>('/users/123');
 * const createResponse = await apiRequest.post<CreateUserResponse>('/users', userData);
 * 
 * // Direct usage with apiClient instance
 * const response = await apiClient.get('/users/123');
 * 
 * // Custom service implementation
 * export const userApi = {
 *   getUser: (id: string) => apiRequest.get<UserResponse>(`/users/${id}`),
 *   createUser: (data: CreateUserRequest) => apiRequest.post<CreateUserResponse>('/users', data),
 *   updateUser: (data: UpdateUserRequest) => apiRequest.put<UpdateUserResponse>('/users', data),
 *   deleteUser: (id: string) => apiRequest.delete<void>(`/users/${id}`),
 * };
 */

/**
 * Base API configuration
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api/v1";

/**
 * Helper function to get access token from NextAuth session
 */
async function getAccessToken(): Promise<string | null> {
    try {
        const session = await getSession();
        return session?.access_token ?? null;
    } catch (error) {
        console.error("Error getting session:", error);
        return null;
    }
}

/**
 * Handle authentication failure by signing out
 */
function handleAuthFailure(): void {
    console.log("Authentication failed, signing out user");
    // void signOut({ callbackUrl: "/auth/signin" });
}

/**
 * Create axios instance with base configuration
 */
const createAxiosInstance = (): AxiosInstance => {
    const instance = axios.create({
        baseURL: API_BASE_URL,
        timeout: 10000,
        headers: {
            "Content-Type": "application/json",
            [TENANT_HEADER]: process.env.NEXT_PUBLIC_TENANT_ID ?? "default",
        },
    });

    // Request interceptor to add auth token
    instance.interceptors.request.use(
        async (config) => {
            const token = await getAccessToken();
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error: Error) => Promise.reject(error)
    );

    // Response interceptor to handle authentication errors
    instance.interceptors.response.use(
        (response) => response,
        async (error: AxiosError) => {
            // Handle 401 Unauthorized
            if (error.response?.status === 401) {
                console.warn("Received 401 Unauthorized, handling authentication failure");
                handleAuthFailure();
                return Promise.reject(new Error("Authentication failed"));
            }

            // Handle 403 Forbidden
            if (error.response?.status === 403) {
                console.warn("Received 403 Forbidden, insufficient permissions");
                return Promise.reject(new Error("Insufficient permissions"));
            }

            return Promise.reject(error instanceof Error ? error : new Error("Request failed"));
        }
    );

    return instance;
};

/**
 * Global axios instance
 */
export const apiClient = createAxiosInstance();

/**
 * Generic API request wrapper
 */
export const apiRequest = {
    /**
     * GET request
     */
    get: async <T>(
        endpoint: string,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> => {
        const response: AxiosResponse<ApiResponse<T>> = await apiClient.get(endpoint, config);
        return response.data;
    },

    getBlob: async (
        endpoint: string,
        config?: AxiosRequestConfig
    ): Promise<Blob> => {
        const response: AxiosResponse<Blob> = await apiClient.get(endpoint, {
            ...config,
            responseType: "blob",
        });
        return response.data;
    },

    /**
     * POST request
     */
    post: async <T>(
        endpoint: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> => {
        const response: AxiosResponse<ApiResponse<T>> = await apiClient.post(endpoint, data, config);
        return response.data;
    },

    /**
     * PUT request
     */
    put: async <T>(
        endpoint: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> => {
        const response: AxiosResponse<ApiResponse<T>> = await apiClient.put(endpoint, data, config);
        return response.data;
    },

    /**
     * DELETE request
     */
    delete: async <T>(
        endpoint: string,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> => {
        const response: AxiosResponse<ApiResponse<T>> = await apiClient.delete(endpoint, config);
        return response.data;
    },

    /**
     * PATCH request
     */
    patch: async <T>(
        endpoint: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> => {
        const response: AxiosResponse<ApiResponse<T>> = await apiClient.patch(endpoint, data, config);
        return response.data;
    },

    baseUrl: API_BASE_URL,
};

export default apiClient;
