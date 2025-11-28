import { apiRequest, apiClient } from "@/core/config/axios";
import type { ApiResponse } from "@/core/types/api";

import type { FileAfterUpload, FileByIdResponseDto } from "../types/file.types";

/**
 * File API service
 *
 * This service provides all file-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */
export const fileApi = {
    /**
     * Upload a file to the server
     */
    uploadFile: async (file: File): Promise<ApiResponse<FileAfterUpload>> => {
        const formData = new FormData();
        formData.append("file", file);

        return apiRequest.post<FileAfterUpload>("/files", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
    },

    uploadFileUrl: `${apiRequest.baseUrl}/files`,

    /**
     * Download a file by its ID
     * Returns the file data as a Blob
     */
    downloadFile: async (id: string): Promise<Blob> => {
        const response = await apiClient.get(`/files/${id}/download`, {
            responseType: "blob",
        });

        return response.data as Blob;
    },

    /**
     * Get file information by ID
     */
    getFileById: async (id: string): Promise<ApiResponse<FileByIdResponseDto>> => {
        return apiRequest.get<FileByIdResponseDto>(`/files/${id}`);
    },

    /**
     * Delete a file by ID
     */
    deleteFile: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/files/${id}`);
    },

    /**
     * Download a file and trigger browser download
     * This is a utility function that combines file download with browser download trigger
     */
    downloadAndSaveFile: async (id: string, fileName?: string): Promise<void> => {
        try {
            // First get file information to get the original filename
            const fileInfo = await fileApi.getFileById(id);

            if (!fileInfo.success || !fileInfo.data) {
                throw new Error("Failed to get file information");
            }

            // Download the file blob
            const blob = await fileApi.downloadFile(id);

            // Create a download link and trigger download
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = fileName ?? fileInfo.data.name;
            document.body.appendChild(link);
            link.click();

            // Cleanup
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error downloading file:", error);
            throw error;
        }
    },
};