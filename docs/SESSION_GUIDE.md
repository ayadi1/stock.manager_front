# Permission System Usage Guide

## Two Approaches to Handle Session Without SessionProvider

Since you don't have a `SessionProvider` wrapper, I've created two solutions:

### 1. **Server-Side Protection (Recommended)**

This approach uses server components and is more secure:

```tsx
// src/app/products/page.tsx
import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import { ProductsContent } from "@/components/ProductsContent";

export default function ProductsPage() {
  return (
    <ServerProtectedPage resource="product" action="view">
      <ProductsContent />
    </ServerProtectedPage>
  );
}
```

**Benefits:**

- ✅ No client-side session fetching
- ✅ More secure (server-side validation)
- ✅ Better SEO (server-side rendering)
- ✅ Faster initial page load

### 2. **Client-Side Protection (Alternative)**

This approach uses a custom session hook that fetches from `/api/auth/session`:

```tsx
// For client components that need session
import { useSession } from "@/hooks/useSession"; // Custom hook, not next-auth
import { ProtectedPage } from "@/components/ProtectedPage";

export default function MyPage() {
  return (
    <ProtectedPage resource="product" action="view">
      <div>Protected content</div>
    </ProtectedPage>
  );
}
```

**Benefits:**

- ✅ Works without SessionProvider
- ✅ Good for interactive components
- ⚠️ Requires client-side API calls

## Files Created/Modified

### Core Files:

- `src/hooks/useSession.ts` - Custom session hook (replaces next-auth useSession)
- `src/components/ServerProtectedPage.tsx` - Server-side page protection
- `src/components/ProtectedPage.tsx` - Client-side page protection (updated)
- `src/components/ProductsContent.tsx` - Example client component

### Usage Examples:

#### Server-Side Protection (Recommended):

```tsx
// For pages that can be server components
import { ServerProtectedPage } from "@/components/ServerProtectedPage";

export default function AdminPage() {
  return (
    <ServerProtectedPage permission="can_manage_users">
      <AdminContent />
    </ServerProtectedPage>
  );
}
```

#### Client-Side Protection:

```tsx
// For pages that need client-side interactivity
"use client";

import { ProtectedPage } from "@/components/ProtectedPage";

export default function InteractivePage() {
  return (
    <ProtectedPage resource="product" action="edit">
      <InteractiveContent />
    </ProtectedPage>
  );
}
```

#### Permission Wrappers (Client-Side):

```tsx
"use client";

import { CanEdit, PermissionWrapper } from "@/components/PermissionWrapper";

export function MyComponent() {
  return (
    <div>
      <CanEdit resource="product">
        <button>Edit Product</button>
      </CanEdit>

      <PermissionWrapper permission="can_manage_settings">
        <AdminPanel />
      </PermissionWrapper>
    </div>
  );
}
```

## Error Resolution

The original error:

```
Error: [next-auth]: `useSession` must be wrapped in a <SessionProvider />
```

**Was caused by:** Using `useSession` from `next-auth/react` without the SessionProvider wrapper.

**Fixed by:**

1. Creating custom `useSession` hook that fetches from `/api/auth/session`
2. Using server-side session handling with `auth()` function
3. Updating all components to use the new approach

## Recommendations

1. **Use Server-Side Protection** for most pages (more secure, better performance)
2. **Use Client-Side Protection** only when you need interactive features that require client-side rendering
3. **Mix both approaches** - server-side for page protection, client-side for component-level permissions

Your permission system is now fully functional without requiring a SessionProvider!
