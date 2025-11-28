---
applyTo: '**'
description: Project context and coding guidelines
---

Code Style and Structure:

- Write concise, type-safe TypeScript code.
- Use functional components and hooks over class components.
- Ensure components are modular, reusable, and maintainable.
- Organize files by feature, grouping related components, hooks, and styles.
- Use shadcn/ui components for consistent UI design and accessibility.
- Implement form validation using Zod schemas with react-hook-form.
- Define Zod schemas in separate files for reusability and type inference.
- Use zodResolver to integrate Zod validation with react-hook-form.

Naming Conventions:

- Use camelCase for variable and function names (e.g., `isFetchingData`, `handleUserInput`).
- Use PascalCase for component names (e.g., `UserProfile`, `ChatScreen`).
- Directory names should be lowercase and hyphenated (e.g., `user-profile`, `chat-screen`).

TypeScript Usage:

- Use TypeScript for all components, favoring interfaces for props and state.
- Enable strict typing in `tsconfig.json`.
- Avoid using `any`; strive for precise types.

Performance Optimization:

- Minimize `useEffect`, `useState`, and heavy computations inside render methods.
- Use `React.memo()` for components with static props to prevent unnecessary re-renders.
- Optimize FlatLists with props like `removeClippedSubviews`, `maxToRenderPerBatch`, and `windowSize`.
- Use `getItemLayout` for FlatLists when items have a consistent size to improve performance.
- Avoid anonymous functions in `renderItem` or event handlers to prevent re-renders.

UI and Styling:

- Ensure responsive design by considering different screen sizes and orientations.

Best Practices:



Security

- Sanitize user inputs to prevent XSS attacks.
- Use react-native-encrypted-storage for secure storage of sensitive data.
- Ensure secure communication with APIs using HTTPS and proper authentication.
- Use Expo's Security guidelines to protect your app: https://docs.expo.dev/guides/security/


- use export default function for defining components and hooks
- use named exports for utility functions
- use `react-hook-form` for form handling
- use `tanstack-query` for data fetching and caching
- use `tailwindcss` for styling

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
