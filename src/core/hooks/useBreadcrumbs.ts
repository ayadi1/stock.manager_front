"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import type { BreadcrumbItem } from "@/core/types/navigation";

export function useBreadcrumbs(): BreadcrumbItem[] {
    const pathname = usePathname();
    const t = useTranslations("navigation");

    const pathSegments = pathname.split("/").filter(Boolean);

    // Remove locale from the path
    const filteredSegments = pathSegments.slice(1);

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t("home"),
            href: "/",
        },
    ];

    let currentPath = "";

    filteredSegments.forEach((segment, index) => {
        currentPath += `/${segment}`;
        const isCurrentPage = index === filteredSegments.length - 1;

        const title = t(segment) === `navigation.${segment}` ? '' : t(segment);
        const defaultTitle = segment.charAt(0).toUpperCase() + segment.slice(1);

        breadcrumbs.push({
            title: title || defaultTitle,
            href: isCurrentPage ? undefined : currentPath,
            isCurrentPage,
        });
    });

    return breadcrumbs;
}