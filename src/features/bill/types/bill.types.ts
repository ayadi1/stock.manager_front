// Request DTOs
export interface CreateBillRequestDto {
    reference?: string;
    header?: string;
    footer?: string;
    dueDate: string; // ISO date string
    items: BillItemRequestDto[];
    clientId: string;
    taxRate: number;
    comment?: string;
}

export interface UpdateBillRequestDto extends CreateBillRequestDto {
    id: string;
}

export interface BillItemRequestDto {
    productId: string;
    quantity: number;
    unitPrice: number;
    taxRate: number;
    index?: number;
}

export interface GetBillsFromPaginationDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface GetBillsFromDropdownDto {
    page?: number;
    size?: number;
    search?: string;
}

// Response DTOs
export interface BillByIdResponseDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    items: BillItemByIdResponseDto[];
    status: BillStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
    commandId: string;
}

export interface BillItemByIdResponseDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export enum BillStatus {
    DRAFT = "DRAFT",
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    PAID = "PAID",
    OVERDUE = "OVERDUE",
    CANCELLED = "CANCELLED",
    REJECTED = "REJECTED"
}

export const billStatusColors: Record<BillStatus, string> = {
    DRAFT: "bg-gray-100 text-gray-800",
    PENDING: "bg-yellow-100 text-yellow-800",
    APPROVED: "bg-green-100 text-green-800",
    PAID: "bg-blue-100 text-blue-800",
    OVERDUE: "bg-red-100 text-red-800",
    CANCELLED: "bg-gray-200 text-gray-600",
    REJECTED: "bg-orange-100 text-orange-800"
};

export interface UpdateBillResponseDto {
    id: string;
}

export interface BillFromPaginationDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    items: BillItemFromPaginationDto[];
    status: BillStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
    commandId: string;
}

export interface BillItemFromPaginationDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export interface BillByProductPaginationDtoResponseDto {
    id: string;
    name: string;
    abbreviation: string;
}

export interface BillItemFromDropdownResponseDto {
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    totalPriceWithTax: number;
    taxRate: number;
    index: number;
}

export interface BillFromDropdownDto {
    id: string;
    reference: string;
    header: string;
    footer: string;
    items: BillItemFromDropdownResponseDto[];
    status: BillStatus;
    clientId: string;
    taxRate: number;
    totalAmount: number;
    totalAmountWithTax: number;
    comment: string;
    commandId: string;
}

export type UpdateBillStatusRequestDto = {
    id: string;
    status: BillStatus;
}