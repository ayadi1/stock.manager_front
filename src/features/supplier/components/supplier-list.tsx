"use client";

import Pagination from "@/components/pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Search, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useDeleteSupplier, useSuppliers } from "../hooks/useSuppliers";
import type { GetSuppliersFromPaginationDto } from "../types/supplier.types";
import { CanDelete, CanEdit } from "@/components/PermissionWrapper";
import confirmAlert from "@/core/utils/confirm-alert";

interface SupplierListProps {
  onCreateSupplier?: () => void;
  onEditSupplier?: (supplierId: string) => void;
}

export default function SupplierList({ onEditSupplier }: SupplierListProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const queryParams: GetSuppliersFromPaginationDto = {
    page: currentPage,
    size: pageSize,
    search: searchTerm,
    sort: "name,asc",
  };

  const { data, isLoading, error } = useSuppliers(queryParams);
  const deleteMutation = useDeleteSupplier();

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(0); // Reset to first page when searching
  };

  const handleDelete = async (supplierId: string) => {
    const isTrue = await confirmAlert({ t });

    if (isTrue) {
      try {
        await deleteMutation.mutateAsync(supplierId);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const suppliers = data?.data?.content ?? [];
  const pagination = data?.data;

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-destructive text-center">
            {t("suppliers.loadError")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("suppliers.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              placeholder={t("suppliers.searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("common.fields.name")}</TableHead>
                <TableHead>{t("common.fields.email")}</TableHead>
                <TableHead>{t("common.fields.phoneNumber")}</TableHead>
                <TableHead>{t("common.fields.address")}</TableHead>
                <TableHead className="text-right">
                  {t("common.actions", { defaultValue: "Actions" })}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center">
                    {t("common.loading")}
                  </TableCell>
                </TableRow>
              ) : suppliers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center">
                    {searchTerm
                      ? t("common.noResults", {
                          defaultValue: "No results found",
                        })
                      : t("suppliers.noSuppliers")}
                  </TableCell>
                </TableRow>
              ) : (
                suppliers.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell className="font-medium">
                      {supplier.name}
                    </TableCell>
                    <TableCell>{supplier.email}</TableCell>
                    <TableCell>{supplier.phoneNumber}</TableCell>
                    <TableCell>{supplier.address}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <CanEdit resource="supplier">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditSupplier?.(supplier.id)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-3 w-3" />
                            {t("common.edit")}
                          </Button>
                        </CanEdit>
                        <CanDelete resource="supplier">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(supplier.id)}
                            disabled={deleteMutation.isPending}
                            className="text-destructive hover:text-destructive flex items-center gap-1"
                          >
                            <Trash2 className="h-3 w-3" />
                            {t("common.delete")}
                          </Button>
                        </CanDelete>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalElements={pagination.totalElements}
            totalPages={pagination.totalPages}
          />
        )}
      </CardContent>
    </Card>
  );
}
