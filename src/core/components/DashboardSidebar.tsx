"use client";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { dashboardNavigation } from "@/core/config/navigation";
import type { NavigationItem } from "@/core/types/navigation";
import { useSession } from "@/lib/hooks/useSession";
import { cn } from "@/lib/utils";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardSidebarProps {
  className?: string;
}

export default function DashboardSidebar({ className }: DashboardSidebarProps) {
  const t = useTranslations("navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const { data: session } = useSession();

  const roles = session?.user?.roles ?? [];

  const filteredNavigation = dashboardNavigation.filter((item) => {
    return (
      !item.neededRoles || item.neededRoles.some((role) => roles.includes(role))
    );
  });

  const isActive = (href: string) => {
    const localizedHref = `/${locale}${href}`;
    return (
      pathname === localizedHref || pathname.startsWith(localizedHref + "/")
    );
  };

  const renderNavItem = (item: NavigationItem) => {
    const Icon = item.icon;
    const localizedHref = `/${locale}${item.href}`;
    const active = isActive(item.href);

    return (
      <SidebarMenuItem key={item.href}>
        <SidebarMenuButton asChild isActive={active}>
          <Link href={localizedHref} className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4" />}
            <span>{t(item.title)}</span>
            {item.badge && (
              <span className="bg-primary/20 ml-auto flex h-6 w-6 items-center justify-center rounded-full text-xs">
                {item.badge}
              </span>
            )}
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar className={cn("border-r", className)}>
      <SidebarHeader className="border-b px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg">
            <span className="text-sm font-bold">SM</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Stock Manager</span>
            <span className="text-muted-foreground text-xs">Dashboard</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>{filteredNavigation.map(renderNavItem)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="flex items-center gap-2">
          <div className="bg-muted flex h-8 w-8 items-center justify-center rounded-full">
            <span className="text-sm font-medium">
              {session?.user?.name?.charAt(0) ?? "U"}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">
              {session?.user?.name ?? "User"}
            </p>
            <p className="text-muted-foreground truncate text-xs">
              {session?.user?.email ?? ""}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut()}
            className="h-8 w-8 p-0"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
