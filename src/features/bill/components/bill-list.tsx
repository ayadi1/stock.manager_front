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
import { useBills, useDeleteBill } from "../hooks/useBills";
import type { GetBillsFromPaginationDto } from "../types/bill.types";
import { CanDelete, CanEdit } from "@/components/PermissionWrapper";
import confirmAlert from "@/core/utils/confirm-alert";

interface BillListProps {
  onCreateBill?: () => void;
  onEditBill?: (billId: string) => void;
}

export default function BillList({ onEditBill }: BillListProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const queryParams: GetBillsFromPaginationDto = {
    page: currentPage,
    size: pageSize,
    search: searchTerm,
    sort: "name,asc",
  };

  const { data, isLoading, error } = useBills(queryParams);
  const deleteMutation = useDeleteBill();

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

  const handleDelete = async (billId: string) => {
    try {
      const isTrue = await confirmAlert({ t });
      if (isTrue) {
        await deleteMutation.mutateAsync(billId);
      }
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const bills = data?.data?.content ?? [];
  const pagination = data?.data;

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-destructive text-center">
            {t("bills.loadError")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("bills.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              placeholder={t("bills.searchPlaceholder")}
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
                <TableHead>{t("bills.reference")}</TableHead>
                <TableHead>{t("bills.status")}</TableHead>
                <TableHead>{t("bills.taxRate")}</TableHead>
                <TableHead>{t("bills.totalAmount")}</TableHead>
                <TableHead>{t("bills.totalAmountWithTax")}</TableHead>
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
              ) : bills.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center">
                    {searchTerm
                      ? t("common.noResults", {
                          defaultValue: "No results found",
                        })
                      : t("bills.noBills")}
                  </TableCell>
                </TableRow>
              ) : (
                bills.map((bill) => (
                  <TableRow key={bill.id}>
                    <TableCell className="font-medium">
                      {bill.reference}
                    </TableCell>
                    <TableCell>{bill.status}</TableCell>
                    <TableCell>{bill.taxRate}%</TableCell>
                    <TableCell>{formatPrice(bill.totalAmount)}</TableCell>
                    <TableCell>
                      {formatPrice(bill.totalAmountWithTax)}
                    </TableCell>
                    <TableCell>
                      <div className="max-w-[30ch] truncate">
                        {bill.comment}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <CanEdit resource="bill">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditBill?.(bill.id)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-3 w-3" />
                            {t("common.edit")}
                          </Button>
                        </CanEdit>
                        <CanDelete resource="bill">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(bill.id)}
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
