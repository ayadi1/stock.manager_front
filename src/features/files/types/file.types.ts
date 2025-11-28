/**
 * File types
 */


export interface FileAfterUpload {
    id: string;
    name: string;
    contentType: string;
    url: string;
}

export interface FileByIdResponseDto {
    id: string;
    name: string;
    contentType: string;
    size: number;
    url: string;
}

export interface UpdateFileResponseDto {
    id: string;
}