"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/core";
import { useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { categoryQueryKeys, useCategory } from "../hooks/useCategories";
import CategoryForm from "./category-form";
import CategoryList from "./category-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function CategoriesPage() {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(
    null,
  );

  const { data: editingCategory } = useCategory(editingCategoryId ?? "");

  const handleCreateCategory = () => {
    setShowCreateDialog(true);
    void queryClient.invalidateQueries({
      queryKey: categoryQueryKeys.all,
    });
  };

  const handleEditCategory = (categoryId: string) => {
    setEditingCategoryId(categoryId);
    void queryClient.invalidateQueries({
      queryKey: categoryQueryKeys.all,
    });
  };

  const handleCloseDialogs = () => {
    setShowCreateDialog(false);
    setEditingCategoryId(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("categories.title", { defaultValue: "Categories" })}
        description={t("categories.description", {
          defaultValue: "Manage measurement units for your Categories",
        })}
      >
        <CanCreate resource="category">
          <Button
            onClick={handleCreateCategory}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            {t("categories.createNew")}
          </Button>
        </CanCreate>
      </PageHeader>

      <CategoryList onEditCategory={handleEditCategory} />

      {/* Create Category Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("categories.createTitle")}</DialogTitle>
          </DialogHeader>
          <CategoryForm
            onSuccess={handleCloseDialogs}
            onCancel={handleCloseDialogs}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog
        open={!!editingCategoryId}
        onOpenChange={() => setEditingCategoryId(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("categories.editTitle")}</DialogTitle>
          </DialogHeader>
          <Separator />
          {editingCategory?.data && (
            <CategoryForm
              category={editingCategory.data}
              onSuccess={handleCloseDialogs}
              onCancel={handleCloseDialogs}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
