"use client";

import { createPermissionChecker, type Permission, type Resource, type Action } from "@/lib/permissions";
import { useSession } from "./useSession";

// Hook to get permission checker
export function usePermissions() {
    const { data: session } = useSession();

    if (!session?.user?.roles) {
        return createPermissionChecker([]);
    }

    return createPermissionChecker(session.user.roles);
}

// Hook to check a specific permission
export function useHasPermission(permission: Permission): boolean {
    const permissions = usePermissions();
    return permissions.hasPermission(permission);
}

// Hook to check resource permission
export function useHasResourcePermission(resource: Resource, action: Action): boolean {
    const permissions = usePermissions();
    return permissions.hasResourcePermission(resource, action);
}

// Hook to check if user has any of the permissions
export function useHasAnyPermission(permissions: Permission[]): boolean {
    const permissionChecker = usePermissions();
    return permissionChecker.hasAnyPermission(permissions);
}

// Hook to check if user has all permissions
export function useHasAllPermissions(permissions: Permission[]): boolean {
    const permissionChecker = usePermissions();
    return permissionChecker.hasAllPermissions(permissions);
}

// Convenience hooks for CRUD operations
export function useCanCreate(resource: Resource): boolean {
    const permissions = usePermissions();
    return permissions.canCreate(resource);
}

export function useCanEdit(resource: Resource): boolean {
    const permissions = usePermissions();
    return permissions.canEdit(resource);
}

export function useCanDelete(resource: Resource): boolean {
    const permissions = usePermissions();
    return permissions.canDelete(resource);
}

export function useCanView(resource: Resource): boolean {
    const permissions = usePermissions();
    return permissions.canView(resource);
}

export function useCanManage(resource: Resource): boolean {
    const permissions = usePermissions();
    return permissions.canManage(resource);
}
