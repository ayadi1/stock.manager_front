# ProductDropdown Component

A reusable dropdown component for selecting products with infinite scrolling, search functionality, SKU display, and form integration using React Hook Form.

## Features

- **Infinite Scrolling**: Automatically loads more data as you scroll down
- **Search Functionality**: Filter products by typing in the search box
- **SKU Display**: Optional display of product SKU codes
- **Form Integration**: Works seamlessly with React Hook Form
- **Default Value Support**: Handles default values correctly
- **TypeScript Support**: Fully typed with generic support
- **Accessible**: Built using shadcn/ui components with proper ARIA attributes
- **Loading States**: Shows loading indicators for better UX
- **Error Handling**: Displays error states when data fetching fails

## Usage

### Basic Usage

```tsx
import { useForm } from "react-hook-form";
import { ProductDropdown } from "@/features/products";

function MyForm() {
  const form = useForm({
    defaultValues: {
      productId: "",
    },
  });

  return (
    <ProductDropdown
      control={form.control}
      name="productId"
      label="Select Product"
      placeholder="Choose a product..."
      showSku={true}
    />
  );
}
```

### With Default Value

```tsx
import { useForm } from "react-hook-form";
import { ProductDropdown } from "@/features/products";

function MyForm() {
  const form = useForm({
    defaultValues: {
      productId: "some-product-id", // Pre-selected product
    },
  });

  return (
    <ProductDropdown
      control={form.control}
      name="productId"
      label="Select Product"
      defaultValue="some-product-id"
      showSku={true}
    />
  );
}
```

### With Form Validation

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ProductDropdown } from "@/features/products";

const schema = z.object({
  productId: z.string().min(1, "Please select a product"),
});

function MyForm() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      productId: "",
    },
  });

  return (
    <ProductDropdown
      control={form.control}
      name="productId"
      label="Product *"
      placeholder="Choose a product..."
      showSku={true}
    />
  );
}
```

### Without SKU Display

```tsx
<ProductDropdown
  control={form.control}
  name="productId"
  label="Select Product"
  placeholder="Choose a product..."
  showSku={false}
/>
```

## Props

| Prop           | Type                    | Required | Default                 | Description                      |
| -------------- | ----------------------- | -------- | ----------------------- | -------------------------------- |
| `control`      | `Control<T>`            | Yes      | -                       | React Hook Form control object   |
| `name`         | `Path<T>`               | Yes      | -                       | Field name in the form           |
| `label`        | `string`                | Yes      | -                       | Label for the dropdown           |
| `defaultValue` | `PathValue<T, Path<T>>` | No       | `undefined`             | Default selected value           |
| `placeholder`  | `string`                | No       | `"Select a product..."` | Placeholder text                 |
| `disabled`     | `boolean`               | No       | `false`                 | Whether the dropdown is disabled |
| `className`    | `string`                | No       | -                       | Additional CSS classes           |
| `showSku`      | `boolean`               | No       | `true`                  | Whether to display product SKU   |

## Data Flow

1. The component uses `useProductsForDropdownInfinite` hook to fetch paginated data
2. Data is loaded initially with the first page
3. As user scrolls, more pages are automatically fetched
4. Search functionality filters results on the server side
5. Selected value is managed by React Hook Form

## API Integration

The component relies on the following API endpoint:

- `GET /products/dropdown` - Returns paginated list of products for dropdown

### Response Format

```typescript
interface ApiResponse<PageResponse<ProductsFromDropDownDto>> {
  success: boolean;
  data: {
    content: ProductsFromDropDownDto[];
    number: number;
    totalPages: number;
    // ... other pagination metadata
  };
}

interface ProductsFromDropDownDto {
  id: string;
  name: string;
  sku?: string;
}
```

## Display Format

The component displays products in the following format:

- **With SKU**: Shows product name and SKU code below
- **Without SKU**: Shows only product name

```
Product Name
SKU: ABC123
```

## Styling

The component uses Tailwind CSS classes and follows the shadcn/ui design system. You can customize the appearance by:

1. **Adding custom classes**: Use the `className` prop
2. **Modifying CSS variables**: Update the design tokens in your CSS
3. **Customizing shadcn/ui components**: Modify the base components in `/components/ui/`

## Performance Considerations

- **Virtualization**: For very large datasets, consider implementing virtual scrolling
- **Debounced Search**: Search requests are automatically debounced by the infinite query
- **Caching**: Data is cached using TanStack Query with a 5-minute stale time
- **Optimistic Updates**: The component handles loading states to provide immediate feedback

## Accessibility

The component includes:

- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Focus management

## Error Handling

The component handles various error states:

- Network errors during data fetching
- Empty search results
- Server errors
- Loading states with appropriate feedback

## Comparison with UnitDropdown

Key differences from the UnitDropdown component:

- **SKU Display**: Products can optionally show SKU codes
- **Data Structure**: Products have more complex data (name + SKU)
- **API Endpoint**: Uses `/products/dropdown` instead of `/units/dropdown`
- **Visual Layout**: Accommodates longer product names and optional SKU display

## Example Implementation

See `ProductDropdownExample.tsx` for a complete working example with form validation and submission.

## Dependencies

- React Hook Form
- TanStack Query (React Query)
- shadcn/ui components
- Lucide React (for icons)
- Tailwind CSS

## Related Components

- `UnitDropdown` - Similar dropdown for units
- `CategoryDropdown` - (To be implemented) Similar dropdown for categories
