"use client";

import { cn } from "@/lib/utils";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useBreadcrumbs } from "@/core/hooks/useBreadcrumbs";
import { useLocale } from "next-intl";
import Link from "next/link";
import { Fragment } from "react";

interface DashboardHeaderProps {
  title?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function DashboardHeader({
  title: _title,
  description: _description,
  className,
  children,
}: DashboardHeaderProps) {
  const breadcrumbs = useBreadcrumbs();
  const locale = useLocale();

  return (
    <header
      className={cn(
        "bg-background flex h-16 shrink-0 items-center gap-2 border-b",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbs.map((item, index) => (
              <Fragment key={item.href ?? item.title}>
                <BreadcrumbItem>
                  {item.isCurrentPage ? (
                    <BreadcrumbPage>{item.title}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={`/${locale}${item.href}`}>{item.title}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="ml-auto flex items-center gap-2 px-4">{children}</div>
    </header>
  );
}
