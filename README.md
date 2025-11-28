# Stock Manager - Refactored Architecture

## Overview

This Stock Manager application has been refactored to provide a modern, scalable dashboard architecture with reusable components and a clean separation of concerns.

## Architecture

### Folder Structure

```
src/
├── app/                    # Next.js app router pages
│   └── [locale]/          # Internationalized routes
│       ├── dashboard/     # Dashboard pages
│       └── auth/          # Authentication pages
├── core/                  # Core reusable components and utilities
│   ├── components/        # Layout components (Dashboard, Sidebar, Header)
│   ├── config/           # Configuration files
│   ├── hooks/            # Core hooks
│   ├── types/            # TypeScript types
│   └── utils/            # Core utilities
├── features/             # Feature-specific components
│   ├── dashboard/        # Dashboard feature
│   ├── products/         # Products feature
│   └── categories/       # Categories feature
├── lib/                  # Shared libraries
│   ├── hooks/            # Shared hooks
│   ├── providers/        # React providers
│   └── utils/            # Utility functions
└── components/           # UI components
    └── ui/               # shadcn/ui components
```

### Core Components

#### DashboardLayout

Main layout component that wraps the dashboard pages with sidebar and header.

#### DashboardSidebar

Sidebar navigation component with configurable navigation items.

#### DashboardHeader

Header component with breadcrumbs and action buttons.

#### PageHeader

Reusable page header component with title, description, and action buttons.

#### DataTable

Generic data table component for displaying tabular data with search, filter, and pagination.

### Features

#### Authentication Flow

- Unauthenticated users are redirected to the sign-in page
- Authenticated users are redirected to the dashboard
- Session management with NextAuth.js

#### Dashboard

- Overview with statistics cards
- Navigation to different sections
- Responsive design

#### Products Management

- List, create, edit, and delete products
- Search and filter functionality
- Categorization support

#### Categories Management

- Manage product categories
- Hierarchical category structure support

## Key Technologies

- **Next.js 15** - React framework with app router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - UI component library
- **next-intl** - Internationalization
- **NextAuth.js** - Authentication
- **React Query** - Data fetching and caching

## Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm start
```

## Usage

### Adding New Features

1. Create a new feature folder in `src/features/`
2. Create feature-specific components
3. Add routes in `src/app/[locale]/dashboard/`
4. Update navigation in `src/core/config/navigation.ts`
5. Add translations in `messages/` files

### Creating Reusable Components

1. Add components to `src/core/components/` for layout-level reusability
2. Add utilities to `src/core/utils/` for core functionality
3. Add hooks to `src/core/hooks/` for shared state logic
4. Export from `src/core/index.ts` for easy importing

### Customizing the UI

1. Update `src/core/config/navigation.ts` for sidebar navigation
2. Modify `src/core/components/DashboardSidebar.tsx` for sidebar styling
3. Update `src/styles/globals.css` for global styles
4. Use shadcn/ui components for consistent design

## Development Guidelines

### Code Organization

- Keep feature-specific code in `src/features/`
- Place reusable components in `src/core/`
- Use TypeScript for type safety
- Follow the established naming conventions

### Component Structure

```tsx
// Example component structure
interface ComponentProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export default function Component({
  title,
  description,
  children,
}: ComponentProps) {
  return (
    <div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}
```

### Internationalization

Add translations to `messages/en.json`, `messages/fr.json`, and `messages/ar.json`:

```json
{
  "featureName": {
    "title": "Feature Title",
    "description": "Feature description"
  }
}
```

Use in components:

```tsx
import { useTranslations } from "next-intl";

export default function Component() {
  const t = useTranslations("featureName");
  return <h1>{t("title")}</h1>;
}
```

## Available Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run start` - Start production server
- `pnpm run lint` - Run ESLint
- `pnpm run lint:fix` - Fix ESLint errors
- `pnpm run format:check` - Check Prettier formatting
- `pnpm run format:write` - Format code with Prettier
- `pnpm run typecheck` - Run TypeScript checks

## Contributing

1. Follow the established architecture patterns
2. Write TypeScript types for all components
3. Add appropriate translations
4. Test components thoroughly
5. Document any new patterns or utilities

## License
