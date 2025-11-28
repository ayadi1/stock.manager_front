"use client";

import Pagination from "@/components/pagination";
import { Badge } from "@/components/ui/badge";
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
import { useDeleteProduct, useProducts } from "../hooks/useProducts";
import type { GetProductsFromPaginationRequest } from "../types/product.types";
import { CanDelete, CanEdit } from "@/components/PermissionWrapper";
import confirmAlert from "@/core/utils/confirm-alert";

interface ProductListProps {
  onCreateProduct?: () => void;
  onEditProduct?: (productId: string) => void;
}

export default function ProductList({ onEditProduct }: ProductListProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const queryParams: GetProductsFromPaginationRequest = {
    page: currentPage,
    size: pageSize,
    search: searchTerm,
    sort: "name,asc",
  };

  const { data, isLoading, error } = useProducts(queryParams);
  const deleteMutation = useDeleteProduct();

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(0); // Reset to first page when searching
  };

  const handleDelete = async (productId: string) => {
    const isTrue = await confirmAlert({ t });

    if (isTrue) {
      try {
        await deleteMutation.mutateAsync(productId);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const products = data?.data?.content ?? [];
  const pagination = data?.data;

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-destructive text-center">
            {t("products.loadError")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("products.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              placeholder={t("products.searchPlaceholder")}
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
                <TableHead>{t("products.sku")}</TableHead>
                <TableHead>{t("products.category")}</TableHead>
                <TableHead>{t("common.fields.unit")}</TableHead>
                <TableHead className="text-right">
                  {t("products.purchasePrice")}
                </TableHead>
                <TableHead className="text-right">
                  {t("products.sellingPrice")}
                </TableHead>
                <TableHead className="text-right">
                  {t("products.quantityInStock")}
                </TableHead>
                <TableHead className="text-right">
                  {t("products.minimumRequiredStock")}
                </TableHead>
                <TableHead>{t("common.fields.image")}</TableHead>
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
              ) : products.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center">
                    {searchTerm
                      ? t("common.noResults", {
                          defaultValue: "No results found",
                        })
                      : t("products.noProducts")}
                  </TableCell>
                </TableRow>
              ) : (
                products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">
                      {product.name}
                    </TableCell>
                    <TableCell>
                      <span className="text-muted-foreground">
                        {product.sku ?? "-"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full border"
                          style={{ backgroundColor: product.category.hexColor }}
                        />
                        {product.category.name}
                      </div>
                    </TableCell>
                    <TableCell>{product.unit.name}</TableCell>
                    <TableCell className="text-right">
                      {formatPrice(product.purchasePrice)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatPrice(product.sellingPrice)}
                    </TableCell>
                    <TableCell className="text-right">
                      {product.quantityInStock?.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {product.minimumRequiredStock?.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {product.imgFileId ? (
                        <Badge variant="secondary">
                          {t("products.hasImage", {
                            defaultValue: "Has Image",
                          })}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">
                          {t("products.noImage", {
                            defaultValue: "No Image",
                          })}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <CanEdit resource="product">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditProduct?.(product.id)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-3 w-3" />
                            {t("common.edit")}
                          </Button>
                        </CanEdit>
                        <CanDelete resource="product">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(product.id)}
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
