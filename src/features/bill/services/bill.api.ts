import { apiRequest } from "@/core/config/axios";
import type { ApiResponse, PageResponse } from "@/core/types/api";
import type { BillByIdResponseDto, BillFromDropdownDto, BillFromPaginationDto, CreateBillRequestDto, GetBillsFromDropdownDto, GetBillsFromPaginationDto, UpdateBillRequestDto, UpdateBillResponseDto, UpdateBillStatusRequestDto } from "../types/bill.types";

/**
 * Bill API service
 *
 * This service provides all bill-related API operations using the generic
 * axios configuration. It handles authentication, token refresh, and error
 * handling automatically through the apiRequest wrapper.
 *
 * All methods return Promise<ApiResponse<T>> where T is the expected response type.
 * The ApiResponse wrapper provides consistent error handling and response structure.
 */
export const billApi = {
    /**
     * Create a new bill
     */
    createBill: async (
        data: CreateBillRequestDto
    ): Promise<ApiResponse<UpdateBillResponseDto>> => {
        return apiRequest.post<UpdateBillResponseDto>("/bills", data);
    },

    /**
     * Get bill by ID
     */
    getBillById: async (
        id: string
    ): Promise<ApiResponse<BillByIdResponseDto>> => {
        return apiRequest.get<BillByIdResponseDto>(`/bills/${id}`);
    },

    /**
     * Update an existing bill
     */
    updateBill: async (
        data: UpdateBillRequestDto
    ): Promise<ApiResponse<UpdateBillResponseDto>> => {
        return apiRequest.put<UpdateBillResponseDto>("/bills", data);
    },

    /**
     * Delete a bill by ID
     */
    deleteBill: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest.delete<void>(`/bills/${id}`);
    },

    /**
     * Get all bills with pagination
     */
    getAllBills: async (
        params: GetBillsFromPaginationDto = {}
    ): Promise<ApiResponse<PageResponse<BillFromPaginationDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.sort) searchParams.append("sort", params.sort);
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/bills?${queryString}` : "/bills";

        return apiRequest.get<PageResponse<BillFromPaginationDto>>(endpoint);
    },
    /**
     * Get bills for dropdown selection
     */
    getBillsForDropDown: async (
        params: GetBillsFromDropdownDto = {}
    ): Promise<ApiResponse<PageResponse<BillFromDropdownDto>>> => {
        const searchParams = new URLSearchParams();

        if (params.page !== undefined) searchParams.append("page", params.page.toString());
        if (params.size !== undefined) searchParams.append("size", params.size.toString());
        if (params.search) searchParams.append("search", params.search);

        const queryString = searchParams.toString();
        const endpoint = queryString ? `/bills/dropdown?${queryString}` : "/bills/dropdown";

        return apiRequest.get<PageResponse<BillFromDropdownDto>>(endpoint);
    },
    /**
     * Download bill as PDF
     */
    downloadBillPdf: async (id: string): Promise<Blob> => {
        return apiRequest.getBlob(`/bills/${id}/pdf`, {
            responseType: "blob"
        });
    },
    /**
     * Update the status of a bill
     */
    updateBillStatus: async (
        body: UpdateBillStatusRequestDto
    ): Promise<ApiResponse<UpdateBillResponseDto>> => {
        return apiRequest.put<UpdateBillResponseDto>(`/bills/update-status`, body);
    }
};
