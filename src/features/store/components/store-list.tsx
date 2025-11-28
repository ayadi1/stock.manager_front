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
import { useDeleteStore, useStores } from "../hooks/useStores";
import type { GetStoresFromPaginationDto } from "../types/store.types";
import { CanDelete, CanEdit } from "@/components/PermissionWrapper";
import confirmAlert from "@/core/utils/confirm-alert";

interface StoreListProps {
  onCreateStore?: () => void;
  onEditStore?: (storeId: string) => void;
}

export default function StoreList({
  onEditStore,
}: StoreListProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const queryParams: GetStoresFromPaginationDto = {
    page: currentPage,
    size: pageSize,
    search: searchTerm,
    sort: "name,asc",
  };

  const { data, isLoading, error } = useStores(queryParams);
  const deleteMutation = useDeleteStore();

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(0); // Reset to first page when searching
  };

  const handleDelete = async (storeId: string) => {
    const isTrue = await confirmAlert({ t });

    if (isTrue) {
      try {
        await deleteMutation.mutateAsync(storeId);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const stores = data?.data?.content ?? [];
  const pagination = data?.data;

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-destructive text-center">
            {t("stores.loadError")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("stores.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              placeholder={t("stores.searchPlaceholder")}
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
                <TableHead>{t("common.fields.phone")}</TableHead>
                <TableHead>{t("common.fields.email")}</TableHead>
                <TableHead>{t("common.fields.location")}</TableHead>
                <TableHead>{t("common.fields.warehouse")}</TableHead>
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
              ) : stores.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center">
                    {searchTerm
                      ? t("common.noResults", {
                          defaultValue: "No results found",
                        })
                      : t("stores.noStores")}
                  </TableCell>
                </TableRow>
              ) : (
                stores.map((store) => (
                  <TableRow key={store.id}>
                    <TableCell className="font-medium">{store.name}</TableCell>
                    <TableCell>{store.phone}</TableCell>
                    <TableCell>{store.email}</TableCell>
                    <TableCell>{store.location}</TableCell>
                    <TableCell>{store.warehouse.name}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <CanEdit resource="store">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditStore?.(store.id)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-3 w-3" />
                            {t("common.edit")}
                          </Button>
                        </CanEdit>
                        <CanDelete resource="store">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(store.id)}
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
