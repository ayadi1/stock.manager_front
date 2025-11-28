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
import {
  createClientSchema,
  updateClientSchema,
  type CreateClientFormData,
  type UpdateClientFormData,
} from "../schemas/client.schemas";
import type { ClientByIdResponseDto } from "../types/client.types";
import { useCreateClient, useUpdateClient } from "../hooks/useClients";
import { toast } from "sonner";

interface ClientFormProps {
  mode: "create" | "edit";
  initialData?: ClientByIdResponseDto;
  onCancel?: () => void;
}

export default function ClientForm({
  initialData,
  onCancel,
  mode,
}: ClientFormProps) {
  const t = useTranslations();
  const isEdit = mode === "edit";
  const router = useRouter();

  // Form setup
  const form = useForm<CreateClientFormData | UpdateClientFormData>({
    resolver: zodResolver(isEdit ? updateClientSchema : createClientSchema),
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
  const updateMutation = useUpdateClient(form.setError);
  const createMutation = useCreateClient(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (
    data: CreateClientFormData | UpdateClientFormData,
  ) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data);
          toast.success(t("clients.createSuccess"));
          router.push("/dashboard/clients");
        } catch (error) {
          console.error("Create client error:", error);
          toast.error(t("clients.createError"));
        }
      } else {
        // For edit mode, ensure we have the id
        try {
          // Ensure we have the id for update
          const updateData = { ...data, id: initialData?.id ?? "" };
          await updateMutation.mutateAsync(updateData);
          toast.success(t("clients.updateSuccess"));
        } catch (error) {
          console.error("Update client error:", error);
          toast.error(t("clients.updateError"));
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
            ? t("clients.createClient")
            : t("clients.editClient")}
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
                      placeholder={t("clients.namePlaceholder", {
                        defaultValue: "Enter client name",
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
                      placeholder={t("clients.emailPlaceholder", {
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
                      placeholder={t("clients.phoneNumberPlaceholder", {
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
                      placeholder={t("clients.addressPlaceholder", {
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
