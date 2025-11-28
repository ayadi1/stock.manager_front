// Define your permission types
export type Permission =
    | 'can_create_product'
    | 'can_edit_product'
    | 'can_delete_product'
    | 'can_view_product'
    | 'can_create_category'
    | 'can_edit_category'
    | 'can_delete_category'
    | 'can_view_category'
    | 'can_create_unit'
    | 'can_edit_unit'
    | 'can_delete_unit'
    | 'can_view_unit'
    | 'can_manage_users'
    | 'can_view_reports'
    | 'can_manage_settings';

// Define resource types
export type Resource = 'product' | 'category' | 'unit' | 'user' | 'report' | 'settings' | 'client' | 'supplier' | 'store' | 'bill' | 'command' | 'estimate';

// Define action types
export type Action = 'create' | 'edit' | 'delete' | 'view' | 'manage';

// Permission checker utility
export class PermissionChecker {
    private userRoles: string[];

    constructor(userRoles: string[]) {
        this.userRoles = userRoles;
    }

    // Check if user has a specific permission
    hasPermission(permission: Permission): boolean {
        return this.userRoles.includes(permission);
    }

    // Check if user has permission for a resource and action
    hasResourcePermission(resource: Resource, action: Action): boolean {
        const permission = `can_${action}_${resource}` as Permission;
        return this.hasPermission(permission);
    }

    // Check if user has any of the provided permissions
    hasAnyPermission(permissions: Permission[]): boolean {
        return permissions.some(permission => this.hasPermission(permission));
    }

    // Check if user has all of the provided permissions
    hasAllPermissions(permissions: Permission[]): boolean {
        return permissions.every(permission => this.hasPermission(permission));
    }

    // Get all user permissions
    getPermissions(): string[] {
        return this.userRoles;
    }

    // Check if user can perform CRUD operations on a resource
    canCreate(resource: Resource): boolean {
        return this.hasResourcePermission(resource, 'create');
    }

    canEdit(resource: Resource): boolean {
        return this.hasResourcePermission(resource, 'edit');
    }

    canDelete(resource: Resource): boolean {
        return this.hasResourcePermission(resource, 'delete');
    }

    canView(resource: Resource): boolean {
        return this.hasResourcePermission(resource, 'view');
    }

    canManage(resource: Resource): boolean {
        return this.hasResourcePermission(resource, 'manage');
    }
}

// Helper function to create permission checker from session
export function createPermissionChecker(userRoles: string[]): PermissionChecker {
    return new PermissionChecker(userRoles);
}
