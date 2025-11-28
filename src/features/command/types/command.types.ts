// Request DTOs
export interface CreateCommandRequestDto {
    reference: string;
    header: string;
    footer: string;
    commandType: string;
    items: CommandItemRequestDto[];
    clientId: string;
    taxRate: number;
    comment: string;
}

export interface UpdateCommandRequestDto extends CreateCommandRequestDto {
    id: string;
}

export interface CommandItemRequestDto {
    productId: string;
    quantity: number;
    unitPrice: number;
    taxRate: number;
    index: number;
}

export interface GetCommandsFromPaginationDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface GetCommandsFromDropdownDto {
    page?: number;
    size?: number;
    search?: string;
}

// Response DTOs
export interface CommandByIdResponseDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    type: string;
    items: CommandItemByIdResponseDto[];
    status: CommandStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
}

export interface CommandItemByIdResponseDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export enum CommandStatus {
    PENDING = "PENDING",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED",
    FAILED = "FAILED"
}

export interface UpdateCommandResponseDto {
    id: string;
}

export interface CommandFromPaginationDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    type: string;
    items: CommandItemFromPaginationDto[];
    status: CommandStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
}

export interface CommandItemFromPaginationDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}


export interface CommandFromDropdownDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    type: string;
    items: CommandItemFromDropdownDto[];
    status: CommandStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
}

export interface CommandItemFromDropdownDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export enum CommandType {
    PURCHASE = "PURCHASE",
    SALE = "SALE",
    RETURN = "RETURN"
}