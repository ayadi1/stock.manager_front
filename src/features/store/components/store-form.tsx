"use client";

import ControlNumberInput from "@/components/reac-hook-form/control-number-input";
import ControlTextInput from "@/components/reac-hook-form/control-text-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateStore, useUpdateStore } from "../hooks/useStores";
import {
  createStoreSchema,
  updateStoreSchema,
  type CreateStoreFormData,
} from "../schemas/store.schemas";
import type {
  StoreByIdResponseDto,
  UpdateStoreRequestDto,
} from "../types/store.types";

interface CreateStoreFormProps {
  mode: "create";
  initialData?: never;
  onCancel?: () => void;
}

interface EditStoreFormProps {
  mode: "edit";
  initialData: StoreByIdResponseDto;
  onCancel?: () => void;
}

type StoreFormProps = CreateStoreFormProps | EditStoreFormProps;

export default function StoreForm({
  mode,
  initialData,
  onCancel,
}: StoreFormProps) {
  const t = useTranslations();
  const isEdit = mode === "edit";
  const router = useRouter();

  // Determine schema and default values based on mode
  const schema = isEdit ? updateStoreSchema : createStoreSchema;
  const defaultValues =
    isEdit && initialData
      ? {
          id: initialData.id,
          name: initialData.name,
          email: initialData.email,
          latitude: initialData.latitude,
          longitude: initialData.longitude,
          phone: initialData.phone,
          location: initialData.location,
          warehouse: initialData.warehouse,
          adminId: "c0a51bab-2c9e-48ab-b65e-d059e3a4710d",
        }
      : {
          name: "",
          adminId: "c0a51bab-2c9e-48ab-b65e-d059e3a4710d",
          email: "",
          phone: "",
          location: "",
          latitude: undefined,
          longitude: undefined,
          warehouse: {
            name: "",
            phone: "",
            location: "",
            latitude: undefined,
            longitude: undefined,
          },
        };

  // Form setup with proper typing
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const createMutation = useCreateStore(form.setError);
  const updateMutation = useUpdateStore(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data as CreateStoreFormData);
          toast.success(t("stores.createSuccess"));
          router.push("/dashboard/stores");
        } catch (error) {
          console.error("Create store error:", error);
          toast.error(t("stores.createError"));
        }
      } else {
        // For edit mode, ensure we have the id
        try {
          // Ensure we have the id for update
          const updateData: UpdateStoreRequestDto = {
            ...data,
            id: initialData?.id,
          } as UpdateStoreRequestDto;
          await updateMutation.mutateAsync(updateData);
          toast.success(t("stores.updateSuccess"));
        } catch (error) {
          console.error("Update store error:", error);
          toast.error(t("stores.updateError"));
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
          {mode === "create" ? t("stores.createStore") : t("stores.editStore")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <ControlTextInput
              control={form.control}
              name="name"
              label={t("common.fields.name", { defaultValue: "Name" })}
              placeholder={t("stores.namePlaceholder", {
                defaultValue: "Enter store name",
              })}
              disabled={isSubmitting}
            />

            <ControlTextInput
              control={form.control}
              name="email"
              label={t("common.fields.email", { defaultValue: "Email" })}
              placeholder={t("stores.emailPlaceholder", {
                defaultValue: "Enter store email",
              })}
              disabled={isSubmitting}
            />

            <ControlTextInput
              control={form.control}
              name="phone"
              label={t("common.fields.phoneNumber", {
                defaultValue: "Phone Number",
              })}
              placeholder={t("stores.phonePlaceholder", {
                defaultValue: "Enter phone number",
              })}
              disabled={isSubmitting}
            />

            <ControlTextInput
              control={form.control}
              name="location"
              label={t("common.fields.location", {
                defaultValue: "Location",
              })}
              placeholder={t("stores.locationPlaceholder", {
                defaultValue: "Enter location",
              })}
              disabled={isSubmitting}
            />

            <ControlNumberInput
              control={form.control}
              name="latitude"
              label={t("common.fields.latitude", {
                defaultValue: "Latitude",
              })}
              placeholder={t("stores.latitudePlaceholder", {
                defaultValue: "Enter latitude",
              })}
              disabled={isSubmitting}
              allowDecimals
              allowNegative
            />

            <ControlNumberInput
              control={form.control}
              name="longitude"
              label={t("common.fields.longitude", {
                defaultValue: "Longitude",
              })}
              placeholder={t("stores.longitudePlaceholder", {
                defaultValue: "Enter longitude",
              })}
              disabled={isSubmitting}
              allowDecimals
              allowNegative
            />

            <div className="border-t pt-6">
              <h3 className="mb-4 text-lg font-medium text-gray-900">
                {t("common.sections.warehouseDetails", {
                  defaultValue: "Warehouse Details",
                })}
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <ControlTextInput
                  control={form.control}
                  name="warehouse.name"
                  label={t("common.fields.warehouseName", {
                    defaultValue: "Warehouse Name",
                  })}
                  placeholder={t("stores.warehouseNamePlaceholder", {
                    defaultValue: "Enter warehouse name",
                  })}
                  disabled={isSubmitting}
                />

                <ControlTextInput
                  control={form.control}
                  name="warehouse.phone"
                  label={t("common.fields.warehousePhone", {
                    defaultValue: "Warehouse Phone",
                  })}
                  placeholder={t("stores.warehousePhonePlaceholder", {
                    defaultValue: "Enter warehouse phone",
                  })}
                  disabled={isSubmitting}
                />

                <ControlTextInput
                  control={form.control}
                  name="warehouse.location"
                  label={t("common.fields.warehouseLocation", {
                    defaultValue: "Warehouse Location",
                  })}
                  placeholder={t("stores.warehouseLocationPlaceholder", {
                    defaultValue: "Enter warehouse location",
                  })}
                  disabled={isSubmitting}
                />

                <ControlNumberInput
                  control={form.control}
                  name="warehouse.latitude"
                  label={t("common.fields.latitude", {
                    defaultValue: "Latitude",
                  })}
                  placeholder={t("stores.latitudePlaceholder", {
                    defaultValue: "Enter latitude",
                  })}
                  disabled={isSubmitting}
                  allowDecimals
                  allowNegative
                />

                <ControlNumberInput
                  control={form.control}
                  name="warehouse.longitude"
                  label={t("common.fields.longitude", {
                    defaultValue: "Longitude",
                  })}
                  placeholder={t("stores.longitudePlaceholder", {
                    defaultValue: "Enter longitude",
                  })}
                  disabled={isSubmitting}
                  allowDecimals
                  allowNegative
                />
              </div>
            </div>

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
