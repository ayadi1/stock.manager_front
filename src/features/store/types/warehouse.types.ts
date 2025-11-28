export interface CreateWarehouseRequestDto{
    name: string;
    phone: string;
    location?: string;
    longitude?: number;
    latitude?: number;
}

export interface WarehouseByIdResponseDto{
    id: string;
    name: string;
    phone: string;
    location?: string;
    longitude?: number;
    latitude?: number;
}

export interface WarehouseFromPaginationDto{
    id: string;
    name: string;
    phone: string;
    location: string;
    longitude: number;
    latitude: number;
}