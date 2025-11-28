import { auth } from "@/server/auth";
import { createPermissionChecker, type Permission, type Resource, type Action } from "@/lib/permissions";

// Get current user's permissions on the server
export async function getServerPermissions() {
    const session = await auth();

    if (!session?.user?.roles) {
        return createPermissionChecker([]);
    }

    return createPermissionChecker(session.user.roles);
}

// Check permission on server
export async function checkServerPermission(permission: Permission): Promise<boolean> {
    const permissions = await getServerPermissions();
    return permissions.hasPermission(permission);
}

// Check resource permission on server
export async function checkServerResourcePermission(resource: Resource, action: Action): Promise<boolean> {
    const permissions = await getServerPermissions();
    return permissions.hasResourcePermission(resource, action);
}

// Middleware to protect API routes
export async function requirePermission(permission: Permission) {
    const hasPermission = await checkServerPermission(permission);

    if (!hasPermission) {
        throw new Error(`Access denied: Missing permission ${permission}`);
    }
}

// Middleware to protect API routes with resource permission
export async function requireResourcePermission(resource: Resource, action: Action) {
    const hasPermission = await checkServerResourcePermission(resource, action);

    if (!hasPermission) {
        throw new Error(`Access denied: Missing permission can_${action}_${resource}`);
    }
}

// Check if user is authenticated
export async function isAuthenticated(): Promise<boolean> {
    const session = await auth();
    return !!session?.user;
}

// Get current user roles
export async function getUserRoles(): Promise<string[]> {
    const session = await auth();
    return session?.user?.roles ?? [];
}
