"use client";

import { type ReactNode } from "react";
import { type Permission, type Resource, type Action } from "@/lib/permissions";
import { usePermissions } from "@/lib/hooks/usePermissions";

interface PermissionWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
  // Option 1: Check specific permission
  permission?: Permission;
  // Option 2: Check resource + action
  resource?: Resource;
  action?: Action;
  // Option 3: Check multiple permissions
  permissions?: Permission[];
  requireAll?: boolean; // If true, requires all permissions. If false, requires any permission
}

export function PermissionWrapper({
  children,
  fallback = null,
  permission,
  resource,
  action,
  permissions,
  requireAll = false,
}: PermissionWrapperProps) {
  const permissionChecker = usePermissions();

  let hasAccess = false;

  if (permission) {
    hasAccess = permissionChecker.hasPermission(permission);
  } else if (resource && action) {
    hasAccess = permissionChecker.hasResourcePermission(resource, action);
  } else if (permissions && permissions.length > 0) {
    hasAccess = requireAll
      ? permissionChecker.hasAllPermissions(permissions)
      : permissionChecker.hasAnyPermission(permissions);
  }

  return hasAccess ? <>{children}</> : <>{fallback}</>;
}

// Specific wrappers for common use cases
interface CrudPermissionWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
  resource: Resource;
}

export function CanCreate({
  children,
  fallback = null,
  resource,
}: CrudPermissionWrapperProps) {
  return (
    <PermissionWrapper resource={resource} action="create" fallback={fallback}>
      {children}
    </PermissionWrapper>
  );
}

export function CanEdit({
  children,
  fallback = null,
  resource,
}: CrudPermissionWrapperProps) {
  return (
    <PermissionWrapper resource={resource} action="edit" fallback={fallback}>
      {children}
    </PermissionWrapper>
  );
}

export function CanDelete({
  children,
  fallback = null,
  resource,
}: CrudPermissionWrapperProps) {
  return (
    <PermissionWrapper resource={resource} action="delete" fallback={fallback}>
      {children}
    </PermissionWrapper>
  );
}

export function CanView({
  children,
  fallback = null,
  resource,
}: CrudPermissionWrapperProps) {
  return (
    <PermissionWrapper resource={resource} action="view" fallback={fallback}>
      {children}
    </PermissionWrapper>
  );
}

export function CanManage({
  children,
  fallback = null,
  resource,
}: CrudPermissionWrapperProps) {
  return (
    <PermissionWrapper resource={resource} action="manage" fallback={fallback}>
      {children}
    </PermissionWrapper>
  );
}
