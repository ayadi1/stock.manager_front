import type { NavigationItem } from "@/core/types/navigation";
import {
    Home,
    Package,
    Ruler,
    Settings,
    ShoppingCart,
    Store,
    Tags,
    UserCheck,
    UserCheck2,
    Users
} from "lucide-react";

export const dashboardNavigation: NavigationItem[] = [
    {
        title: "dashboard",
        href: "/dashboard",
        icon: Home,
    },
    {
        title: "products",
        href: "/dashboard/products",
        icon: Package,
        neededRoles: ['can_view_product']
    },
    {
        title: "categories",
        href: "/dashboard/categories",
        icon: Tags,
        neededRoles: ['can_view_category']
    },
    {
        title: "units",
        href: "/dashboard/units",
        icon: Ruler,
        neededRoles: ['can_view_unit']
    },
    {
        title: "clients",
        href: "/dashboard/clients",
        icon: UserCheck,
        neededRoles: ['can_view_client']
    },
    {
        title: "suppliers",
        href: "/dashboard/suppliers",
        icon: UserCheck2,
        neededRoles: ['can_view_supplier']
    },
    {
        title: "stores",
        href: "/dashboard/stores",
        icon: Store,
        neededRoles: ['can_view_store']
    },
    {
        title: "bills",
        href: "/dashboard/bills",
        icon: ShoppingCart,
        neededRoles: ['can_view_bill']
    },
    {
        title: "estimates",
        href: "/dashboard/estimates",
        icon: ShoppingCart,
        neededRoles: ['can_view_estimate']
    },
    {
        title: "commands",
        href: "/dashboard/commands",
        icon: ShoppingCart,
        neededRoles: ['can_view_command']
    },
    {
        title: "users",
        href: "/dashboard/users",
        icon: Users,
        neededRoles: ['can_view_user', 'developer']
    },
    {
        title: "settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
];
