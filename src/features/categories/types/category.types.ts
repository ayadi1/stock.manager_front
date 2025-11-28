/**
 * Category-related TypeScript types that match the Spring Boot DTOs
 */

// Request DTOs
export interface CreateCategoryRequest {
    name: string;
    hexColor?: string;
    imgFileId?: string;
}

export interface UpdateCategoryRequest extends CreateCategoryRequest {
    id: string;
}

export interface GetCategoriesFromPaginationRequest {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface GetCategoriesFromDropDownRequest {
    page?: number;
    size?: number;
    search?: string;
}

// Response DTOs
export interface CategoryResponse {
    id: string;
    name: string;
    hexColor: string;
    imgFileId?: string;
}

export interface CategoryByIdResponse {
    id: string;
    name: string;
    hexColor: string;
    imgFileId?: string;
}

export interface CategoriesFromPaginationResponse {
    id: string;
    name: string;
    hexColor: string;
    imgFileId?: string;
}

export interface UpdateCategoryResponse {
    id: string;
}

export interface CategoryByProductIdResponseDto {
    id: string;
    name: string;
    hexColor: string;
    imgFileId?: string;
}

export interface CategoryByProductPaginationResponse {
    id: string;
    name: string;
    hexColor: string;
    imgFileId?: string;
}

export interface CategoryByProductPaginationDtoResponseDto {
    id: string;
    name: string;
    hexColor: string;
    imgFileId?: string;
}

export interface CategoriesFromDropDownDto {
    id: string;
    name: string;
    hexColor: string;
    imgFileId?: string;
}