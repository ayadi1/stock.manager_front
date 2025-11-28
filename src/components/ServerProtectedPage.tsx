import { redirect } from "next/navigation";
import { auth } from "@/server/auth";
import {
  createPermissionChecker,
  type Permission,
  type Resource,
  type Action,
} from "@/lib/permissions";
import { type ReactNode } from "react";

interface ServerProtectedPageProps {
  children: ReactNode;
  // Option 1: Check specific permission
  permission?: Permission;
  // Option 2: Check resource + action
  resource?: Resource;
  action?: Action;
  // Option 3: Check multiple permissions
  permissions?: Permission[];
  requireAll?: boolean;
  // Redirect options
  redirectTo?: string;
  unauthorizedComponent?: ReactNode;
}

export async function ServerProtectedPage({
  children,
  permission,
  resource,
  action,
  permissions,
  requireAll = false,
  redirectTo = "/unauthorized",
  unauthorizedComponent,
}: ServerProtectedPageProps) {
  const session = await auth();

  // Check if user is authenticated
  if (!session?.user) {
    redirect("/api/auth/signin");
  }

  // Check permissions
  const userRoles = session.user.roles ?? [];
  const permissionChecker = createPermissionChecker(userRoles);

  let hasAccess = false;

  if (permission) {
    hasAccess = permissionChecker.hasPermission(permission);
  } else if (resource && action) {
    hasAccess = permissionChecker.hasResourcePermission(resource, action);
  } else if (permissions && permissions.length > 0) {
    hasAccess = requireAll
      ? permissionChecker.hasAllPermissions(permissions)
      : permissionChecker.hasAnyPermission(permissions);
  } else {
    // No specific permission required, just need to be authenticated
    hasAccess = true;
  }

  if (!hasAccess) {
    if (unauthorizedComponent) {
      return <>{unauthorizedComponent}</>;
    }
    redirect(redirectTo);
  }

  return <>{children}</>;
}

// Higher-order component for server-side page protection
export function withServerPermission<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  permissionConfig: Omit<ServerProtectedPageProps, "children">,
) {
  return async function ServerPermissionProtectedComponent(props: P) {
    return (
      <ServerProtectedPage {...permissionConfig}>
        <WrappedComponent {...props} />
      </ServerProtectedPage>
    );
  };
}
