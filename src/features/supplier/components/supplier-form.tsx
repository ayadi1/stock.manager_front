"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateSupplier, useUpdateSupplier } from "../hooks/useSuppliers";
import {
  createSupplierSchema,
  updateSupplierSchema,
  type CreateSupplierFormData,
  type UpdateSupplierFormData,
} from "../schemas/supplier.schemas";
import type { SupplierByIdResponseDto } from "../types/supplier.types";

interface SupplierFormProps {
  mode: "create" | "edit";
  initialData?: SupplierByIdResponseDto;
  onCancel?: () => void;
}

export default function SupplierForm({
  initialData,
  onCancel,
  mode,
}: SupplierFormProps) {
  const t = useTranslations();
  const isEdit = mode === "edit";
  const router = useRouter();

  // Form setup
  const form = useForm<CreateSupplierFormData | UpdateSupplierFormData>({
    resolver: zodResolver(isEdit ? updateSupplierSchema : createSupplierSchema),
    defaultValues:
      mode === "edit" && initialData
        ? {
            id: initialData.id,
            name: initialData.name,
            address: initialData.address,
            email: initialData.email,
            phoneNumber: initialData.phoneNumber,
          }
        : {
            name: "",
            address: "",
            phoneNumber: "",
            email: "",
          },
  });
  const updateMutation = useUpdateSupplier(form.setError);
  const createMutation = useCreateSupplier(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (
    data: CreateSupplierFormData | UpdateSupplierFormData,
  ) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data);
          toast.success(t("suppliers.createSuccess"));
          router.push("/dashboard/suppliers");
        } catch (error) {
          console.error("Create supplier error:", error);
          toast.error(t("suppliers.createError"));
        }
      } else {
        // For edit mode, ensure we have the id
        try {
          const updateData = { ...data, id: initialData?.id ?? "" };
          await updateMutation.mutateAsync(updateData);
          toast.success(t("suppliers.updateSuccess"));
        } catch (error) {
          console.error("Update supplier error:", error);
          toast.error(t("suppliers.updateError"));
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
            ? t("suppliers.createSupplier")
            : t("suppliers.editSupplier")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t("common.fields.name", { defaultValue: "Name" })}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t("suppliers.namePlaceholder", {
                        defaultValue: "Enter supplier name",
                      })}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t("common.fields.email", { defaultValue: "Email" })}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder={t("suppliers.emailPlaceholder", {
                        defaultValue: "Enter email address",
                      })}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t("common.fields.phoneNumber", {
                      defaultValue: "Phone Number",
                    })}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder={t("suppliers.phoneNumberPlaceholder", {
                        defaultValue: "Enter phone number",
                      })}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t("common.fields.address", { defaultValue: "Address" })}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t("suppliers.addressPlaceholder", {
                        defaultValue: "Enter address",
                      })}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isSubmitting}
                className="flex-1"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("common.saving", { defaultValue: "Updating..." })}
                  </>
                ) : isEdit ? (
                  t("common.edit", { defaultValue: "Edit" })
                ) : (
                  t("common.save", { defaultValue: "Save" })
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
