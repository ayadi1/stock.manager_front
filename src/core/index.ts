// Core layout components
export { default as DashboardLayout } from "./components/DashboardLayout";
export { default as DashboardSidebar } from "./components/DashboardSidebar";
export { default as DashboardHeader } from "./components/DashboardHeader";
export { default as PageHeader } from "./components/PageHeader";

// Core hooks
export { useBreadcrumbs } from "./hooks/useBreadcrumbs";

// Core types
export type { NavigationItem, BreadcrumbItem, SidebarConfig } from "./types/navigation";

// Core config
export { dashboardNavigation } from "./config/navigation";
export { apiClient, apiRequest } from "./config/axios";

// Core utils
export { applyApiValidationErrors } from "./utils/form";
