"use client";

import Pagination from "@/components/pagination";
import { CanDelete, CanEdit } from "@/components/PermissionWrapper";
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
import confirmAlert from "@/core/utils/confirm-alert";
import {
  useCommands,
  useDeleteCommand,
  type GetCommandsFromPaginationDto,
} from "@/features/command";
import { Edit, Search, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface CommandListProps {
  onCreateCommand?: () => void;
  onEditCommand?: (commandId: string) => void;
}

export default function CommandList({ onEditCommand }: CommandListProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const queryParams: GetCommandsFromPaginationDto = {
    page: currentPage,
    size: pageSize,
    search: searchTerm,
    sort: "name,asc",
  };

  const { data, isLoading, error } = useCommands(queryParams);
  const deleteMutation = useDeleteCommand();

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

  const handleDelete = async (commandId: string) => {
    const isTrue = await confirmAlert({ t });

    if (isTrue) {
      try {
        await deleteMutation.mutateAsync(commandId);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const commands = data?.data?.content ?? [];
  const pagination = data?.data;

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-destructive text-center">
            {t("commands.loadError")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("commands.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              placeholder={t("commands.searchPlaceholder")}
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
                <TableHead>{t("commands.reference")}</TableHead>
                <TableHead>{t("commands.status")}</TableHead>
                <TableHead>{t("common.fields.type")}</TableHead>
                <TableHead>{t("commands.taxRate")}</TableHead>
                <TableHead>{t("commands.totalAmount")}</TableHead>
                <TableHead>{t("commands.totalAmountWithTax")}</TableHead>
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
              ) : commands.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center">
                    {searchTerm
                      ? t("common.noResults", {
                          defaultValue: "No results found",
                        })
                      : t("commands.noCommands")}
                  </TableCell>
                </TableRow>
              ) : (
                commands.map((command) => (
                  <TableRow key={command.id}>
                    <TableCell className="font-medium">
                      {command.reference}
                    </TableCell>
                    <TableCell>{command.status}</TableCell>
                    <TableCell>{command.type}</TableCell>
                    <TableCell>{command.taxRate}%</TableCell>
                    <TableCell>{formatPrice(command.totalAmount)}</TableCell>
                    <TableCell>
                      {formatPrice(command.totalAmountWithTax)}
                    </TableCell>
                    <TableCell>
                      <div className="max-w-[30ch] truncate">
                        {command.comment}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <CanEdit resource="command">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditCommand?.(command.id)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-3 w-3" />
                            {t("common.edit")}
                          </Button>
                        </CanEdit>
                        <CanDelete resource="command">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(command.id)}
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
