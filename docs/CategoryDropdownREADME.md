# CategoryDropdown Component

A reusable dropdown component for selecting categories with infinite scrolling, search functionality, color indicators, and form integration using React Hook Form.

## Features

- **Infinite Scrolling**: Automatically loads more data as you scroll down
- **Search Functionality**: Filter categories by typing in the search box
- **Color Indicators**: Optional display of category color codes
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
import { CategoryDropdown } from "@/features/categories";

function MyForm() {
  const form = useForm({
    defaultValues: {
      categoryId: "",
    },
  });

  return (
    <CategoryDropdown
      control={form.control}
      name="categoryId"
      label="Select Category"
      placeholder="Choose a category..."
      showColor={true}
    />
  );
}
```

### With Default Value

```tsx
import { useForm } from "react-hook-form";
import { CategoryDropdown } from "@/features/categories";

function MyForm() {
  const form = useForm({
    defaultValues: {
      categoryId: "some-category-id", // Pre-selected category
    },
  });

  return (
    <CategoryDropdown
      control={form.control}
      name="categoryId"
      label="Select Category"
      defaultValue="some-category-id"
      showColor={true}
    />
  );
}
```

### With Form Validation

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CategoryDropdown } from "@/features/categories";

const schema = z.object({
  categoryId: z.string().min(1, "Please select a category"),
});

function MyForm() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      categoryId: "",
    },
  });

  return (
    <CategoryDropdown
      control={form.control}
      name="categoryId"
      label="Category *"
      placeholder="Choose a category..."
      showColor={true}
    />
  );
}
```

### Without Color Display

```tsx
<CategoryDropdown
  control={form.control}
  name="categoryId"
  label="Select Category"
  placeholder="Choose a category..."
  showColor={false}
/>
```

## Props

| Prop           | Type                    | Required | Default                  | Description                       |
| -------------- | ----------------------- | -------- | ------------------------ | --------------------------------- |
| `control`      | `Control<T>`            | Yes      | -                        | React Hook Form control object    |
| `name`         | `Path<T>`               | Yes      | -                        | Field name in the form            |
| `label`        | `string`                | Yes      | -                        | Label for the dropdown            |
| `defaultValue` | `PathValue<T, Path<T>>` | No       | `undefined`              | Default selected value            |
| `placeholder`  | `string`                | No       | `"Select a category..."` | Placeholder text                  |
| `disabled`     | `boolean`               | No       | `false`                  | Whether the dropdown is disabled  |
| `className`    | `string`                | No       | -                        | Additional CSS classes            |
| `showColor`    | `boolean`               | No       | `true`                   | Whether to display category color |

## Data Flow

1. The component uses `useCategoriesForDropdownInfinite` hook to fetch paginated data
2. Data is loaded initially with the first page
3. As user scrolls, more pages are automatically fetched
4. Search functionality filters results on the server side
5. Selected value is managed by React Hook Form

## API Integration

The component relies on the following API endpoint:

- `GET /categories/dropdown` - Returns paginated list of categories for dropdown

### Response Format

```typescript
interface ApiResponse<PageResponse<CategoriesFromDropDownDto>> {
  success: boolean;
  data: {
    content: CategoriesFromDropDownDto[];
    number: number;
    totalPages: number;
    // ... other pagination metadata
  };
}

interface CategoriesFromDropDownDto {
  id: string;
  name: string;
  hexColor: string;
  imgFileId?: string;
}
```

## Visual Features

### Color Indicators

The component displays categories with colored circles representing their hex color:

- **With Color**: Shows category name with a colored circle indicator
- **Without Color**: Shows only category name

```
🔴 Electronics
🔵 Books
🟢 Clothing
```

The color indicators are displayed both in the dropdown options and in the selected value display.

## Styling

The component uses Tailwind CSS classes and follows the shadcn/ui design system. You can customize the appearance by:

1. **Adding custom classes**: Use the `className` prop
2. **Modifying CSS variables**: Update the design tokens in your CSS
3. **Customizing shadcn/ui components**: Modify the base components in `/components/ui/`

### Color Indicator Styling

The color indicators are styled with:

- 16px width and height (`w-4 h-4`)
- Rounded corners (`rounded-full`)
- Border for definition (`border border-gray-300`)
- Dynamic background color from `hexColor` property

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
- Color-blind friendly design (colors are supplemented with text)

## Error Handling

The component handles various error states:

- Network errors during data fetching
- Empty search results
- Server errors
- Loading states with appropriate feedback

## Comparison with Other Dropdowns

Key differences from other dropdown components:

**vs UnitDropdown:**

- **Color Display**: Categories show color indicators
- **Visual Design**: More colorful and visually distinctive
- **Data Structure**: Categories have hex colors and optional images

**vs ProductDropdown:**

- **Color vs SKU**: Categories show colors instead of SKU codes
- **Simpler Data**: Categories have less complex data structure
- **Visual Focus**: More emphasis on visual identification

## Example Implementation

See `CategoryDropdownExample.tsx` for a complete working example with form validation and submission.

## Dependencies

- React Hook Form
- TanStack Query (React Query)
- shadcn/ui components
- Lucide React (for icons)
- Tailwind CSS

## Related Components

- `UnitDropdown` - Similar dropdown for units
- `ProductDropdown` - Similar dropdown for products

## Notes

- Color values should be valid hex colors in the format `#RRGGBB`
- The component gracefully handles missing color values
- Image file IDs are supported but not currently displayed in the dropdown
- The component is fully responsive and works on mobile devices
