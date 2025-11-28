
// Request Dto
export interface CreateClientRequestDto {
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface GetClientsFromDropdownDto {
    page?: number;
    size?: number;
    search?: string;
}

export interface GetClientsFromPaginationDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface UpdateClientRequestDto extends CreateClientRequestDto {
    id: string;
}

// Response Dto
export interface ClientByIdResponseDto {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface ClientFromDropdownDto {
    id: string;
    name: string;
}

export interface ClientFromPaginationDto {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface UpdateClientResponseDto {
    id: string;
}