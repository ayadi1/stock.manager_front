"use client";

import FileDropzone from "@/components/file-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DatePicker } from "@/components/ui/date-picker";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CategoryDropdown } from "@/features/categories";
import { UnitDropdown } from "@/features/units";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateProduct, useUpdateProduct } from "../hooks/useProducts";
import {
  createProductSchema,
  updateProductSchema,
  type CreateProductFormData,
  type UpdateProductFormData,
} from "../schemas/product.schemas";
import type { ProductByIdResponse } from "../types/product.types";
import { StoreDropdown } from "@/features/store";

interface CreateProductFormProps {
  mode: "create";
  initialData?: never;
  onCancel?: () => void;
}

interface EditProductFormProps {
  mode: "edit";
  initialData: ProductByIdResponse;
  onCancel?: () => void;
}

type ProductFormProps = CreateProductFormProps | EditProductFormProps;

export default function ProductForm({
  mode,
  initialData,
  onCancel,
}: ProductFormProps) {
  const t = useTranslations();
  const router = useRouter();

  const schema = mode === "create" ? createProductSchema : updateProductSchema;

  const form = useForm<CreateProductFormData | UpdateProductFormData>({
    resolver: zodResolver(schema),
    defaultValues:
      mode === "edit" && initialData
        ? {
            id: initialData.id,
            name: initialData.name,
            sku: initialData.sku ?? "",
            description: initialData.description ?? "",
            purchasePrice: initialData.purchasePrice,
            sellingPrice: initialData.sellingPrice,
            imgFileId: initialData.imgFileId ?? "",
            expirationDate: initialData.expirationDate ?? "",
            categoryId: initialData.categoryId,
            unitId: initialData.unitId,
            minimumRequiredStock: initialData.minimumRequiredStock,
            quantityInStock: initialData.quantityInStock,
            storeId: initialData.storeId,
          }
        : {
            name: "",
            sku: "",
            description: "",
            purchasePrice: 0,
            sellingPrice: 0,
            imgFileId: "",
            expirationDate: "",
            categoryId: "",
            unitId: "",
            minimumRequiredStock: 0,
            quantityInStock: 0,
            storeId: "",
          },
  });
  const updateMutation = useUpdateProduct(form.setError);
  const createMutation = useCreateProduct(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (
    data: CreateProductFormData | UpdateProductFormData,
  ) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data);
          toast.success(t("products.createSuccess"));
          router.push("/dashboard/products");
        } catch (error) {
          console.error("Create product error:", error);
          toast.error(t("products.createError"));
        }
      } else {
        try {
          const updateData = { ...data, id: initialData.id };
          await updateMutation.mutateAsync(updateData);
          toast.success(t("products.updateSuccess"));
        } catch (error) {
          console.error("Update product error:", error);
          toast.error(t("products.updateError"));
        }
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {mode === "create"
            ? t("products.addProduct")
            : t("products.editProduct")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Product Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("products.productName")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("products.productNamePlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* SKU */}
              <FormField
                control={form.control}
                name="sku"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("products.sku")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("products.skuPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Category */}
              <FormItem>
                <CategoryDropdown
                  control={form.control}
                  name="categoryId"
                  label={t("products.category")}
                  placeholder={t("products.selectCategory")}
                />
                <FormMessage />
              </FormItem>

              {/* Unit */}
              <FormItem>
                <UnitDropdown
                  control={form.control}
                  name="unitId"
                  label={t("common.fields.unit")}
                  placeholder={t("products.selectUnit")}
                />
                <FormMessage />
              </FormItem>

              {/* Store */}
              <FormItem>
                <StoreDropdown
                  control={form.control}
                  name="storeId"
                  label={t("common.fields.store")}
                  placeholder={t("products.selectStore")}
                />
                <FormMessage />
              </FormItem>

              {/* Purchase Price */}
              <FormField
                control={form.control}
                name="purchasePrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("products.purchasePrice")}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value) || 0)
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Selling Price */}
              <FormField
                control={form.control}
                name="sellingPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("products.sellingPrice")}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value) || 0)
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* quantityInStock */}
              <FormField
                control={form.control}
                name="quantityInStock"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("products.quantityInStock")}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        placeholder="0"
                        step="0.01"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value) || 0)
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* minimumRequiredStock */}
              <FormField
                control={form.control}
                name="minimumRequiredStock"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("products.minimumRequiredStock")}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value) || 0)
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Expiration Date */}
              <FormField
                control={form.control}
                name="expirationDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("products.expirationDate")}</FormLabel>
                    <FormControl>
                      <DatePicker
                        date={field.value ? new Date(field.value) : undefined}
                        onDateChange={(date) => {
                          if (date) {
                            // Convert date to ISO datetime string
                            field.onChange(
                              `${date.toISOString().split("T")[0]}T00:00:00`,
                            );
                          } else {
                            field.onChange("");
                          }
                        }}
                        placeholder="Select expiration date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("products.productDescription")}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t("products.descriptionPlaceholder")}
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Image Upload */}
            <FormField
              control={form.control}
              name="imgFileId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("common.fields.image")}</FormLabel>
                  <FormControl>
                    <FileDropzone
                      fileId={field.value ?? null}
                      onFileChange={(fileId) => field.onChange(fileId ?? "")}
                      acceptedFileTypes={[
                        "image/png",
                        "image/jpg",
                        "image/jpeg",
                        "image/gif",
                        "image/webp",
                      ]}
                      multiple={false}
                      maxFileSize={5 * 1024 * 1024} // 5MB
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isSubmitting}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? t("common.saving")
                  : mode === "create"
                    ? t("products.createProduct")
                    : t("products.updateProduct")}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
