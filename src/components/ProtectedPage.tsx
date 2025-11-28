"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { type Permission, type Resource, type Action } from "@/lib/permissions";

interface ProtectedPageProps {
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
  showLoading?: boolean;
  unauthorizedComponent?: ReactNode;
}

interface SessionData {
  user: {
    id: string;
    email: string;
    name: string;
    roles: string[];
  };
  access_token: string;
  error?: string | null;
}

export function ProtectedPage({
  children,
  permission,
  resource,
  action,
  permissions,
  requireAll = false,
  redirectTo = "/unauthorized",
  showLoading = true,
  unauthorizedComponent,
}: ProtectedPageProps) {
  const router = useRouter();
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    // Fetch session data from API
    const fetchSession = async () => {
      try {
        const response = await fetch("/api/auth/session");
        if (response.ok) {
          const sessionData = (await response.json()) as SessionData;
          setSession(sessionData);

          // Check permissions
          const userRoles = sessionData?.user?.roles ?? [];
          let accessGranted = false;

          if (permission) {
            accessGranted = userRoles.includes(permission);
          } else if (resource && action) {
            const requiredPermission = `can_${action}_${resource}`;
            accessGranted = userRoles.includes(requiredPermission);
          } else if (permissions && permissions.length > 0) {
            accessGranted = requireAll
              ? permissions.every((p) => userRoles.includes(p))
              : permissions.some((p) => userRoles.includes(p));
          } else {
            // No specific permission required, just need to be authenticated
            accessGranted = !!sessionData?.user;
          }

          setHasAccess(accessGranted);

          // Handle redirects
          if (!sessionData?.user) {
            router.push("/api/auth/signin");
            return;
          }

          if (!accessGranted && !unauthorizedComponent) {
            router.push(redirectTo);
          }
        } else {
          // Not authenticated
          router.push("/api/auth/signin");
        }
      } catch (error) {
        console.error("Error fetching session:", error);
        router.push("/api/auth/signin");
      } finally {
        setLoading(false);
      }
    };

    void fetchSession();
  }, [
    permission,
    resource,
    action,
    permissions,
    requireAll,
    redirectTo,
    router,
    unauthorizedComponent,
  ]);

  if (loading) {
    return showLoading ? (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    ) : null;
  }

  if (!session?.user) {
    return null; // Will redirect to signin
  }

  if (!hasAccess) {
    return <>{unauthorizedComponent}</> || null;
  }

  return <>{children}</>;
}

// Higher-order component for page protection
export function withPermission<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  permissionConfig: Omit<ProtectedPageProps, "children">,
) {
  return function PermissionProtectedComponent(props: P) {
    return (
      <ProtectedPage {...permissionConfig}>
        <WrappedComponent {...props} />
      </ProtectedPage>
    );
  };
}
