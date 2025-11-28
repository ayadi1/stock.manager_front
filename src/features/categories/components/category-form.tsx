"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import FileDropzone from "@/components/file-dropzone";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";

import { useCreateCategory, useUpdateCategory } from "../hooks/useCategories";
import {
  createCategorySchema,
  updateCategorySchema,
  type CreateCategoryFormData,
  type UpdateCategoryFormData,
} from "../schemas/category.schemas";
import type { CategoryResponse } from "../types/category.types";
import { Separator } from "@/components/ui/separator";

interface CategoryFormProps {
  category?: CategoryResponse;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function CategoryForm({
  category,
  onSuccess,
  onCancel,
}: CategoryFormProps) {
  const t = useTranslations();
  const isEditing = !!category;

  // Use proper typing with FieldValues
  const form = useForm<UpdateCategoryFormData | CreateCategoryFormData>({
    resolver: zodResolver(
      isEditing ? updateCategorySchema : createCategorySchema,
    ),
    defaultValues: {
      name: category?.name ?? "",
      hexColor: category?.hexColor ?? "#c3c3c3",
      imgFileId: category?.imgFileId ?? "",
      id: category?.id ?? "",
    },
  });

  const createMutation = useCreateCategory(form.setError);
  const updateMutation = useUpdateCategory(form.setError);

  const onSubmit = async (data: CreateCategoryFormData) => {
    try {
      if (isEditing && category) {
        // For updating, add the ID to the data
        const updateData: UpdateCategoryFormData = {
          ...data,
          id: category.id,
        };
        await updateMutation.mutateAsync(updateData);

        toast.success(t("common.updateSuccess"));
      } else {
        // For creating, use data as is
        await createMutation.mutateAsync(data);
        toast.success(t("common.createSuccess"));
      }

      onSuccess?.();
      form.reset();
    } catch (error) {
      console.error("Category operation failed:", error);
      toast.error(
        isEditing ? t("common.updateError") : t("common.createError"),
      );
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("common.fields.name")}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t("common.fields.namePlaceholder")}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="hexColor"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("common.fields.color")}</FormLabel>
              <FormControl>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    className="h-10 w-16 rounded border p-1"
                    {...field}
                  />
                  <Input placeholder="#c3c3c3" className="flex-1" {...field} />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="imgFileId"
          render={() => (
            <FormItem>
              <FileDropzone
                acceptedFileTypes={["image/*"]}
                onFileChange={(fileId) => {
                  form.setValue("imgFileId", fileId ?? "");
                }}
                fileId={form.watch("imgFileId")}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <Separator />
        <div className="flex gap-2 pt-4">
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading
              ? t("common.saving")
              : isEditing
                ? t("common.edit")
                : t("common.save")}
          </Button>
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
            >
              {t("common.cancel")}
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
}
