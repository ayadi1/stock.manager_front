# Frontend Structure for Spring Boot Integration

This document explains how the frontend is structured to work with your Spring Boot backend.

## Project Structure

### Core Types (`src/core/types/`)

- **`api.ts`**: Common API response types that match your Spring Boot `ApiResponse` structure
- **`navigation.ts`**: Navigation types (already exists)

### Features (`src/features/categories/`)

```
features/categories/
├── types/
│   └── category.types.ts          # TypeScript interfaces matching your DTOs
├── schemas/
│   └── category.schemas.ts        # Zod validation schemas for forms
├── services/
│   └── category.api.ts            # API service with fetch/axios calls
├── hooks/
│   └── useCategories.ts           # React Query hooks for data fetching
├── components/
│   ├── CategoryForm.tsx           # Form component for create/edit
│   ├── CategoryList.tsx           # List component with pagination
│   └── CategoriesPage.tsx         # Main page component
└── CategoriesPage.tsx             # Page export
```

### UI Components (`src/components/ui/`)

- **`form.tsx`**: Form components for react-hook-form
- **`dialog.tsx`**: Modal dialog components
- **`badge.tsx`**: Badge component for displaying status

## API Integration

### 1. TypeScript Types

The types in `category.types.ts` match your Spring Boot DTOs:

```typescript
// Matches CreateCategoryRequestDto
export interface CreateCategoryRequest {
  name: string;
  hexColor?: string;
  imgFileId?: string;
}

// Matches UpdateCategoryRequestDto
export interface UpdateCategoryRequest extends CreateCategoryRequest {
  id: string;
}

// Matches CategoryByIdResponseDto
export interface CategoryByIdResponse {
  id: string;
  name: string;
  hexColor: string;
  imgFileId?: string;
}
```

### 2. API Service

The `category.api.ts` service handles:

- HTTP requests with proper headers
- Authentication token management
- Token refresh logic
- Error handling

```typescript
export const categoryApi = {
  createCategory: (data: CreateCategoryRequest) =>
    Promise<ApiResponse<UpdateCategoryResponse>>,
  getCategoryById: (id: string) => Promise<ApiResponse<CategoryByIdResponse>>,
  updateCategory: (data: UpdateCategoryRequest) =>
    Promise<ApiResponse<UpdateCategoryResponse>>,
  deleteCategory: (id: string) => Promise<ApiResponse<void>>,
  getAllCategories: (params) =>
    Promise<ApiResponse<PageResponse<CategoriesFromPaginationResponse>>>,
};
```

### 3. React Query Integration

The `useCategories.ts` hooks provide:

- Data fetching with caching
- Optimistic updates
- Error handling
- Loading states

```typescript
const { data, isLoading, error } = useCategories(params);
const createMutation = useCreateCategory();
const updateMutation = useUpdateCategory();
const deleteMutation = useDeleteCategory();
```

### 4. Form Validation

Zod schemas in `category.schemas.ts` match your Spring Boot validation:

```typescript
export const createCategorySchema = z.object({
  name: z
    .string()
    .min(1, "Category name is required")
    .max(255, "Category name must be between 1 and 255 characters"),
  hexColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Hex color must be in format #RRGGBB")
    .default("#c3c3c3"),
  imgFileId: z
    .string()
    .max(255, "Image file ID must be up to 255 characters")
    .optional(),
});
```

## Authentication

### Token Management

The API service includes:

- **Access Token**: Stored in localStorage and added to request headers
- **Refresh Token**: Used to get new access tokens when expired
- **Automatic Refresh**: Intercepts 401 responses and attempts token refresh
- **Fallback**: Redirects to login if refresh fails

### Configuration

Set your API base URL in `.env.production`:

```env
NEXT_PUBLIC_API_BASE_URL="http://localhost:8080/api/v1"
```

## Usage Example

### Creating a Category

```tsx
import { useCreateCategory } from "@/features/categories/hooks/useCategories";

const createMutation = useCreateCategory();

const handleSubmit = async (data) => {
  try {
    await createMutation.mutateAsync({
      name: "Electronics",
      hexColor: "#3B82F6",
      imgFileId: null,
    });
    // Success handling
  } catch (error) {
    // Error handling
  }
};
```

### Fetching Categories

```tsx
import { useCategories } from "@/features/categories/hooks/useCategories";

const CategoriesList = () => {
  const { data, isLoading, error } = useCategories({
    page: 0,
    size: 10,
    search: "",
    sort: "name,asc",
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading categories</div>;

  return (
    <div>
      {data?.data?.content?.map((category) => (
        <div key={category.id}>{category.name}</div>
      ))}
    </div>
  );
};
```

## Dependencies Added

- `axios`: HTTP client (optional, using fetch by default)
- `@tanstack/react-query`: Data fetching and caching
- `@hookform/resolvers`: Form validation integration
- `zod`: Schema validation
- `sonner`: Toast notifications
- `@radix-ui/react-*`: UI component primitives

## Next Steps

1. **Add Translation Keys**: Update your translation files with the required keys
2. **Test API Integration**: Start your Spring Boot backend and test the API calls
3. **Add Error Boundaries**: Implement error boundaries for better error handling
4. **Add Loading States**: Enhance loading states and skeleton components
5. **Add More Features**: Follow this same pattern for products, settings, etc.

This structure provides a solid foundation for integrating with your Spring Boot backend while maintaining clean separation of concerns and reusable components.
