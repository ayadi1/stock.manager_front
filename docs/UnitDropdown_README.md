# UnitDropdown Component

A reusable dropdown component for selecting units with infinite scrolling, search functionality, and form integration using React Hook Form.

## Features

- **Infinite Scrolling**: Automatically loads more data as you scroll down
- **Search Functionality**: Filter units by typing in the search box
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
import { UnitDropdown } from "@/features/units";

function MyForm() {
  const form = useForm({
    defaultValues: {
      unitId: "",
    },
  });

  return (
    <UnitDropdown
      control={form.control}
      name="unitId"
      label="Select Unit"
      placeholder="Choose a unit..."
    />
  );
}
```

### With Default Value

```tsx
import { useForm } from "react-hook-form";
import { UnitDropdown } from "@/features/units";

function MyForm() {
  const form = useForm({
    defaultValues: {
      unitId: "some-unit-id", // Pre-selected unit
    },
  });

  return (
    <UnitDropdown
      control={form.control}
      name="unitId"
      label="Select Unit"
      defaultValue="some-unit-id"
    />
  );
}
```

### With Form Validation

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UnitDropdown } from "@/features/units";

const schema = z.object({
  unitId: z.string().min(1, "Please select a unit"),
});

function MyForm() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      unitId: "",
    },
  });

  return (
    <UnitDropdown
      control={form.control}
      name="unitId"
      label="Unit *"
      placeholder="Choose a unit..."
    />
  );
}
```

## Props

| Prop           | Type                    | Required | Default              | Description                      |
| -------------- | ----------------------- | -------- | -------------------- | -------------------------------- |
| `control`      | `Control<T>`            | Yes      | -                    | React Hook Form control object   |
| `name`         | `Path<T>`               | Yes      | -                    | Field name in the form           |
| `label`        | `string`                | Yes      | -                    | Label for the dropdown           |
| `defaultValue` | `PathValue<T, Path<T>>` | No       | `undefined`          | Default selected value           |
| `placeholder`  | `string`                | No       | `"Select a unit..."` | Placeholder text                 |
| `disabled`     | `boolean`               | No       | `false`              | Whether the dropdown is disabled |
| `className`    | `string`                | No       | -                    | Additional CSS classes           |

## Data Flow

1. The component uses `useUnitsForDropdownInfinite` hook to fetch paginated data
2. Data is loaded initially with the first page
3. As user scrolls, more pages are automatically fetched
4. Search functionality filters results on the server side
5. Selected value is managed by React Hook Form

## API Integration

The component relies on the following API endpoint:

- `GET /units/dropdown` - Returns paginated list of units for dropdown

### Response Format

```typescript
interface ApiResponse<PageResponse<UnitsFromDropDownDto>> {
  success: boolean;
  data: {
    content: UnitsFromDropDownDto[];
    number: number;
    totalPages: number;
    // ... other pagination metadata
  };
}

interface UnitsFromDropDownDto {
  id: string;
  name: string;
  abbreviation: string;
}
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

## Example Implementation

See `UnitDropdownExample.tsx` for a complete working example with form validation and submission.

## Dependencies

- React Hook Form
- TanStack Query (React Query)
- shadcn/ui components
- Lucide React (for icons)
- Tailwind CSS
