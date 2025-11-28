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
import { useDeleteEstimate, useEstimates } from "../hooks/useEstimates";
import type { GetEstimatesFromPaginationDto } from "../types/estimate.types";
import { CanDelete, CanEdit } from "@/components/PermissionWrapper";
import confirmAlert from "@/core/utils/confirm-alert";

interface EstimateListProps {
  onCreateEstimate?: () => void;
  onEditEstimate?: (estimateId: string) => void;
}

export default function EstimateList({ onEditEstimate }: EstimateListProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const queryParams: GetEstimatesFromPaginationDto = {
    page: currentPage,
    size: pageSize,
    search: searchTerm,
    sort: "name,asc",
  };

  const { data, isLoading, error } = useEstimates(queryParams);
  const deleteMutation = useDeleteEstimate();

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(0); // Reset to first page when searching
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const handleDelete = async (estimateId: string) => {
    const confirmResult = await confirmAlert({ t });

    if (confirmResult.isConfirmed) {
      try {
        await deleteMutation.mutateAsync(estimateId);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const estimates = data?.data?.content ?? [];
  const pagination = data?.data;

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-destructive text-center">
            {t("estimates.loadError")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("estimates.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              placeholder={t("estimates.searchPlaceholder")}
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
                <TableHead>{t("estimates.reference")}</TableHead>
                <TableHead>{t("estimates.status")}</TableHead>
                <TableHead>{t("estimates.taxRate")}</TableHead>
                <TableHead>{t("estimates.totalAmount")}</TableHead>
                <TableHead>{t("estimates.totalAmountWithTax")}</TableHead>
                <TableHead>{t("common.fields.comment")}</TableHead>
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
              ) : estimates.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center">
                    {searchTerm
                      ? t("common.noResults", {
                          defaultValue: "No results found",
                        })
                      : t("estimates.noEstimates")}
                  </TableCell>
                </TableRow>
              ) : (
                estimates.map((estimate) => (
                  <TableRow key={estimate.id}>
                    <TableCell className="font-medium">
                      {estimate.reference}
                    </TableCell>
                    <TableCell>{estimate.status}</TableCell>
                    <TableCell>{estimate.taxRate}%</TableCell>
                    <TableCell>{formatPrice(estimate.totalAmount)}</TableCell>
                    <TableCell>
                      {formatPrice(estimate.totalAmountWithTax)}
                    </TableCell>
                    <TableCell>
                      <div className="max-w-[30ch] truncate">
                        {estimate.comment}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <CanEdit resource="estimate">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditEstimate?.(estimate.id)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-3 w-3" />
                            {t("common.edit")}
                          </Button>
                        </CanEdit>
                        <CanDelete resource="estimate">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(estimate.id)}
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
