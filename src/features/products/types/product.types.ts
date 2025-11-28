import type { CategoryByProductIdResponseDto, CategoryByProductPaginationDtoResponseDto } from "@/features/categories";
import type { UnitByProductIdResponseDto, UnitByProductPaginationDtoResponseDto } from "@/features/units";

// Request Dto
export interface CreateProductRequestDto {
    name: string;
    sku?: string;
    description?: string;
    purchasePrice: number;
    sellingPrice: number;
    imgFileId?: string;
    expirationDate?: string;
    categoryId: string;
    unitId: string;
    quantityInStock: number;
    minimumRequiredStock: number;
    storeId: string;
}

export interface GetProductsFromDropDownRequest {
    page?: number;
    size?: number;
    search?: string;
}

export interface GetProductsFromPaginationRequest {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface UpdateProductRequestDto extends CreateProductRequestDto {
    id: string;
}

// Response Dto
export interface ProductByIdResponse {
    id: string;
    name: string;
    sku?: string;
    description?: string;
    purchasePrice: number;
    sellingPrice: number;
    imgFileId?: string;
    expirationDate?: string;
    categoryId: string;
    unitId: string;
    category: CategoryByProductIdResponseDto;
    unit: UnitByProductIdResponseDto;
    quantityInStock: number;
    minimumRequiredStock: number;
    storeId: string;
}

export interface ProductsFromDropDownResponse {
    id: string;
    name: string;
    sku?: string;
}

export interface ProductsFromPaginationResponse {
    id: string;
    name: string;
    sku?: string;
    description?: string;
    purchasePrice: number;
    sellingPrice: number;
    imgFileId?: string;
    expirationDate?: string;
    categoryId: string;
    unitId: string;
    category: CategoryByProductPaginationDtoResponseDto;
    unit: UnitByProductPaginationDtoResponseDto;
    quantityInStock: number;
    minimumRequiredStock: number;
    storeId: string;
}

export interface UpdateProductResponse {
    id: string;
}

export interface ProductsFromDropDownDto {
    id: string;
    name: string;
    sku?: string;
}