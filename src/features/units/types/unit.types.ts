// Request DTOs
export interface CreateUnitRequestDto {
    name: string;
    abbreviation: string;
}

export interface UpdateUnitRequestDto extends CreateUnitRequestDto {
    id: string;
}
export interface GetUnitsFromPaginationRequestDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface GetUnitsFromDropDownRequestDto {
    page?: number;
    size?: number;
    search?: string;
}

// Response DTOs
export interface UnitByIdResponseDto {
    id: string;
    name: string;
    abbreviation: string;
}

export interface UnitByProductIdResponseDto {
    id: string;
    name: string;
    abbreviation: string;
}

export interface UnitByProductPaginationResponseDto {
    id: string;
    name: string;
    abbreviation: string;
}

export interface UpdateUnitResponseDto {
    id: string;
    name: string;
    abbreviation: string;
}
export interface UnitFromPaginationDto {
    id: string;
    name: string;
    abbreviation: string;
}

export interface UnitByProductPaginationDtoResponseDto {
    id: string;
    name: string;
    abbreviation: string;
}

export interface UnitsFromDropDownDto {
    id: string;
    name: string;
    abbreviation: string;
}