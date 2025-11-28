import type { CreateWarehouseRequestDto, WarehouseByIdResponseDto, WarehouseFromPaginationDto } from "./warehouse.types";

// Request Dto
export interface CreateStoreRequestDto {
    adminId: string;
    warehouse: CreateWarehouseRequestDto;
    name: string;
    phone: string;
    email: string;
    location?: string;
    longitude?: number;
    latitude?: number;
}

export interface GetStoresFromDropdownDto {
    page?: number;
    size?: number;
    search?: string;
}

export interface GetStoresFromPaginationDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface UpdateStoreRequestDto extends CreateStoreRequestDto {
    id: string;
}

// Response Dto
export interface StoreByIdResponseDto {
    id: string;
    name: string;
    phone: string;
    email: string;
    location: string;
    longitude: number;
    latitude: number;
    warehouse: WarehouseByIdResponseDto;
}

export interface StoreFromDropdownDto {
    id: string;
    name: string;
}

export interface StoreFromPaginationDto {
    id: string;
    name: string;
    phone: string;
    email: string;
    location: string;
    longitude: number;
    latitude: number;
    warehouse: WarehouseFromPaginationDto;
}

export interface UpdateStoreResponseDto {
    id: string;
}