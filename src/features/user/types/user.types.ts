export interface CreateUserRequestDto {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
}

export interface GetUsersFromDropDownRequestDto {
    page?: number;
    size?: number;
    search?: string;
}

export interface GetUsersFromPaginationRequestDto {
    page?: number;
    size?: number;
    sort?: string;
    search?: string;
}

export interface UpdateUserPermissionsDto {
    id: string;
    permissions: string[];
}

export interface UpdateUserRequestDto extends CreateUserRequestDto {
    id: string;
}

export interface UpdateUserResponseDto {
    id: string;
}

export interface UserByIdResponseDto {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    phoneNumber: string;
    permissions: string[];
}

export interface UsersFromDropDownResponseDto {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
}

export interface UsersFromPaginationResponseDto {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;
}

export interface UpdateUserPasswordRequestDto {
    id: string;
    newPassword: string;
}