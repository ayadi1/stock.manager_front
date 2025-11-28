// Request DTOs
export interface CreateEstimateRequestDto {
    reference?: string;
    header?: string;
    footer?: string;
    dueDate: string; // ISO date string
    items: EstimateItemRequestDto[];
    clientId: string;
    taxRate: number;
    comment?: string;
}

export interface UpdateEstimateRequestDto extends CreateEstimateRequestDto {
    id: string;
}

export interface EstimateItemRequestDto {
    productId: string;
    quantity: number;
    unitPrice: number;
    taxRate: number;
    index?: number;
}

export interface GetEstimatesFromPaginationDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface GetEstimatesFromDropdownDto {
    page?: number;
    size?: number;
    search?: string;
}

// Response DTOs
export interface EstimateByIdResponseDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    items: EstimateItemByIdResponseDto[];
    status: EstimateStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
    commandId: string;
    isValidated: boolean;
}

export interface EstimateItemByIdResponseDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export enum EstimateStatus {
    DRAFT = "DRAFT",
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    PAID = "PAID",
    OVERDUE = "OVERDUE",
    CANCELLED = "CANCELLED",
    REJECTED = "REJECTED"
}

export interface UpdateEstimateResponseDto {
    id: string;
}

export interface EstimateFromPaginationDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    items: EstimateItemFromPaginationDto[];
    status: EstimateStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
    commandId: string;
    isValidated: boolean;
}

export interface EstimateItemFromPaginationDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export interface EstimateByProductPaginationDtoResponseDto {
    id: string;
    name: string;
    abbreviation: string;
}

export interface EstimateItemFromDropdownResponseDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export interface EstimateFromDropdownDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    items: EstimateItemFromDropdownResponseDto[];
    status: EstimateStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
    commandId: string;
    isValidated: boolean;
}

export type ValidateEstimateRequestDto = {
    id: string;
}