/**
 * Core API types that match the Spring Boot backend structure
 */

export interface ApiResponse<T = unknown> {
    success: boolean;
    message: string;
    data?: T;
    error?: ErrorDetails;
    timestamp: string;
}

export interface ErrorDetails {
    code?: string;
    message: string;
    validationErrors?: Record<string, string[]>;
    details?: string;
}

export interface PaginationParams {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface PageResponse<T> {
    content: T[];
    pageable: {
        sort: {
            empty: boolean;
            sorted: boolean;
            unsorted: boolean;
        };
        offset: number;
        pageSize: number;
        pageNumber: number;
        paged: boolean;
        unpaged: boolean;
    };
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: {
        empty: boolean;
        sorted: boolean;
        unsorted: boolean;
    };
    first: boolean;
    numberOfElements: number;
    empty: boolean;
}
