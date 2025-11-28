import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
    title: string;
    href: string;
    icon?: LucideIcon;
    isActive?: boolean;
    badge?: string | number;
    children?: NavigationItem[];
    neededRoles?: string[];
}

export interface BreadcrumbItem {
    title: string;
    href?: string;
    isCurrentPage?: boolean;
}

export interface SidebarConfig {
    navigation: NavigationItem[];
    user?: {
        name: string;
        email: string;
        avatar?: string;
    };
}
