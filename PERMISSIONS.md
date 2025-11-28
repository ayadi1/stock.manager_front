# Permission System Documentation

This document explains how to use the comprehensive permission system integrated with Keycloak roles in your Next.js application.

## Overview

The permission system extracts roles from Keycloak JWT tokens and provides:

- Type-safe permission checking
- Client-side and server-side protection
- React hooks and components
- API route protection
- Page-level protection

## Setup

1. **Keycloak Configuration**: Make sure your Keycloak users have roles like:
   - `can_create_product`
   - `can_edit_product`
   - `can_delete_product`
   - `can_view_product`
   - `can_manage_users`
   - `can_view_reports`
   - etc.

2. **Authentication**: The system automatically extracts roles from Keycloak tokens and stores them in the session.

## Usage Examples

### 1. Client-Side Permission Checking

#### Using Hooks

```tsx
import {
  useCanCreate,
  useCanEdit,
  useHasPermission,
} from "@/hooks/usePermissions";

function MyComponent() {
  const canCreate = useCanCreate("product");
  const canEdit = useCanEdit("product");
  const hasSpecificPermission = useHasPermission("can_manage_users");

  return (
    <div>
      {canCreate && <button>Create Product</button>}
      {canEdit && <button>Edit Product</button>}
      {hasSpecificPermission && <button>Manage Users</button>}
    </div>
  );
}
```

#### Using Permission Wrapper Components

```tsx
import {
  CanCreate,
  CanEdit,
  PermissionWrapper,
} from "@/components/PermissionWrapper";

function ProductCard() {
  return (
    <div>
      <h3>Product Name</h3>

      <CanCreate resource="product">
        <button>Create New</button>
      </CanCreate>

      <CanEdit resource="product">
        <button>Edit</button>
      </CanEdit>

      <PermissionWrapper permission="can_manage_users">
        <button>Admin Panel</button>
      </PermissionWrapper>

      {/* Multiple permissions - require ANY */}
      <PermissionWrapper
        permissions={["can_edit_product", "can_delete_product"]}
        requireAll={false}
      >
        <button>Modify Product</button>
      </PermissionWrapper>

      {/* Multiple permissions - require ALL */}
      <PermissionWrapper
        permissions={["can_edit_product", "can_delete_product"]}
        requireAll={true}
        fallback={<p>You need both edit and delete permissions</p>}
      >
        <button>Full Control</button>
      </PermissionWrapper>
    </div>
  );
}
```

### 2. Page-Level Protection

#### Using ProtectedPage Component

```tsx
import { ProtectedPage } from "@/components/ProtectedPage";

export default function ProductsPage() {
  return (
    <ProtectedPage resource="product" action="view">
      <div>
        <h1>Products</h1>
        {/* Your page content */}
      </div>
    </ProtectedPage>
  );
}
```

#### Using Higher-Order Component

```tsx
import { withPermission } from "@/components/ProtectedPage";

function AdminPanel() {
  return (
    <div>
      <h1>Admin Panel</h1>
      {/* Admin content */}
    </div>
  );
}

export default withPermission(AdminPanel, {
  permission: "can_manage_users",
  redirectTo: "/unauthorized",
});
```

### 3. Server-Side Protection

#### API Route Protection

```tsx
import { requireResourcePermission } from "@/lib/serverPermissions";

export async function GET() {
  try {
    await requireResourcePermission("product", "view");
    // Your API logic here
    return NextResponse.json({ products: [] });
  } catch {
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }
}
```

#### Server Actions Protection

```tsx
import { requirePermission } from "@/lib/serverPermissions";

export async function createProduct(formData: FormData) {
  try {
    await requirePermission("can_create_product");
    // Your server action logic
  } catch {
    throw new Error("Access denied");
  }
}
```

#### Server Component Protection

```tsx
import { getServerPermissions } from "@/lib/serverPermissions";

export default async function ServerComponent() {
  const permissions = await getServerPermissions();

  if (!permissions.canView("product")) {
    return <div>Access denied</div>;
  }

  return (
    <div>
      <h1>Products</h1>
      {permissions.canCreate("product") && <button>Create Product</button>}
    </div>
  );
}
```

### 4. Advanced Permission Patterns

#### Complex Permission Logic

```tsx
import { usePermissions } from "@/hooks/usePermissions";

function ComplexComponent() {
  const permissions = usePermissions();

  // Custom permission logic
  const canManageInventory = permissions.hasAnyPermission([
    "can_edit_product",
    "can_create_product",
    "can_delete_product",
  ]);

  const isSuperAdmin = permissions.hasAllPermissions([
    "can_manage_users",
    "can_manage_settings",
    "can_view_reports",
  ]);

  return (
    <div>
      {canManageInventory && <InventoryPanel />}
      {isSuperAdmin && <SuperAdminPanel />}
    </div>
  );
}
```

#### Dynamic Permission Checking

```tsx
function DynamicPermissionCheck({
  resource,
  action,
}: {
  resource: string;
  action: string;
}) {
  const permissions = usePermissions();
  const hasPermission = permissions.hasResourcePermission(
    resource as Resource,
    action as Action,
  );

  return hasPermission ? <AllowedComponent /> : <DeniedComponent />;
}
```

## Permission Types

The system supports these permission types:

### Resources

- `product`
- `category`
- `unit`
- `user`
- `report`
- `settings`

### Actions

- `create`
- `edit`
- `delete`
- `view`
- `manage`

### Specific Permissions

- `can_create_product`
- `can_edit_product`
- `can_delete_product`
- `can_view_product`
- `can_create_category`
- `can_edit_category`
- `can_delete_category`
- `can_view_category`
- `can_create_unit`
- `can_edit_unit`
- `can_delete_unit`
- `can_view_unit`
- `can_manage_users`
- `can_view_reports`
- `can_manage_settings`

## Security Notes

1. **Server-side validation**: Always validate permissions on the server side, especially for sensitive operations.

2. **Client-side is for UX**: Client-side permission checks are for user experience only and should not be relied upon for security.

3. **Token refresh**: The system automatically refreshes tokens and updates permissions when tokens expire.

4. **Error handling**: The system gracefully handles permission errors and provides appropriate feedback.

## Troubleshooting

1. **Roles not showing**: Check that your Keycloak user has the correct roles assigned.

2. **Permissions not updating**: The system updates permissions when tokens refresh. You may need to sign out and back in.

3. **TypeScript errors**: Make sure you're using the correct permission types as defined in the system.

4. **Server-side errors**: Check that your server-side functions are properly catching and handling permission errors.
