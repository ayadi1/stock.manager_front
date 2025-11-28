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
import type { GetUsersFromPaginationRequestDto } from "../types/user.types";
import { useDeleteUser, useUsers } from "../hooks";
import UpdateUserPermissions from "./update-user-permissions";
import { CanDelete, CanEdit } from "@/components/PermissionWrapper";
import confirmAlert from "@/core/utils/confirm-alert";
import UpdateUserPassword from "./update-user-password";
import UpdateUserStatus from "./update-user-status";

interface UserListProps {
  onEditUser?: (userId: string) => void;
  onCreateUser?: () => void;
}

export default function UserList({ onEditUser }: UserListProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const queryParams: GetUsersFromPaginationRequestDto = {
    page: currentPage,
    size: pageSize,
    search: searchTerm,
    sort: "name,asc",
  };

  const { data, isLoading, error } = useUsers(queryParams);
  const deleteMutation = useDeleteUser();

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(0); // Reset to first page when searching
  };

  const handleDelete = async (userId: string) => {
    const isTrue = await confirmAlert({ t });
    if (isTrue) {
      try {
        await deleteMutation.mutateAsync(userId);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const users = data?.data?.content ?? [];
  const pagination = data?.data;

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-destructive text-center">
            {t("users.loadError", {
              defaultValue: "Failed to load users",
            })}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("users.title", { defaultValue: "Users" })}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              placeholder={t("users.searchPlaceholder", {
                defaultValue: "Search users...",
              })}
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
                <TableHead>
                  {t("users.username", { defaultValue: "Username" })}
                </TableHead>
                <TableHead>
                  {t("common.fields.name", { defaultValue: "Name" })}
                </TableHead>
                <TableHead>
                  {t("users.email", { defaultValue: "Email" })}
                </TableHead>
                <TableHead>
                  {t("users.phoneNumber", { defaultValue: "Phone Number" })}
                </TableHead>
                <TableHead>
                  {t("users.status", { defaultValue: "Status" })}
                </TableHead>
                <TableHead className="text-right">
                  {t("common.actions", { defaultValue: "Actions" })}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center">
                    {t("common.loading", { defaultValue: "Loading..." })}
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center">
                    {searchTerm
                      ? t("common.noResults", {
                          defaultValue: "No results found",
                        })
                      : t("users.noUsers", {
                          defaultValue: "No users found",
                        })}
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      {user.username}
                    </TableCell>
                    <TableCell>
                      {user.firstName} {user.lastName}
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.phoneNumber}</TableCell>
                    <TableCell>
                      <UpdateUserStatus
                        isActive={user.isActive}
                        userId={user.id}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <UpdateUserPassword userId={user.id} />
                        <UpdateUserPermissions userId={user.id} />
                        <CanEdit resource="user">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditUser?.(user.id)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-3 w-3" />
                            {t("common.edit", { defaultValue: "Edit" })}
                          </Button>
                        </CanEdit>
                        <CanDelete resource="user">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(user.id)}
                            disabled={deleteMutation.isPending}
                            className="text-destructive hover:text-destructive flex items-center gap-1"
                          >
                            <Trash2 className="h-3 w-3" />
                            {t("common.delete", { defaultValue: "Delete" })}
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
