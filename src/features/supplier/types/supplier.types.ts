
// Request Dto
export interface CreateSupplierRequestDto {
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface GetSuppliersFromDropdownDto {
    page?: number;
    size?: number;
    search?: string;
}

export interface GetSuppliersFromPaginationDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface UpdateSupplierRequestDto extends CreateSupplierRequestDto {
    id: string;
}

// Response Dto
export interface SupplierByIdResponseDto {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface SupplierFromDropdownDto {
    id: string;
    name: string;
}

export interface SupplierFromPaginationDto {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface UpdateSupplierResponseDto {
    id: string;
}