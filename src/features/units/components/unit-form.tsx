"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useCreateUnit, useUnit, useUpdateUnit } from "../hooks/useUnits";
import {
  createUnitSchema,
  updateUnitSchema,
  type CreateUnitFormData,
  type UpdateUnitFormData,
} from "../schemas/unit.schemas";

interface UnitFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  unitId?: string;
  mode: "create" | "edit";
}

export default function UnitForm({
  open,
  onOpenChange,
  unitId,
  mode,
}: UnitFormProps) {
  const t = useTranslations();
  const isEdit = mode === "edit";

  // Hooks
  const { data: unitData, isLoading: isLoadingUnit } = useUnit(
    isEdit && unitId ? unitId : "",
  );

  // Form setup
  const form = useForm<CreateUnitFormData | UpdateUnitFormData>({
    resolver: zodResolver(isEdit ? updateUnitSchema : createUnitSchema),
    defaultValues: {
      name: "",
      abbreviation: "",
      ...(isEdit && { id: unitId ?? "" }),
    },
  });
  const createMutation = useCreateUnit(form.setError);
  const updateMutation = useUpdateUnit(form.setError);

  // Reset form when unit data changes or dialog opens/closes
  useEffect(() => {
    if (isEdit && unitData?.data) {
      form.reset({
        id: unitData.data.id,
        name: unitData.data.name,
        abbreviation: unitData.data.abbreviation,
      });
    } else if (!isEdit) {
      form.reset({
        name: "",
        abbreviation: "",
      });
    }
  }, [unitData, isEdit, form, open]);

  // Reset form when dialog closes
  useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  const onSubmit = async (data: CreateUnitFormData | UpdateUnitFormData) => {
    try {
      if (isEdit) {
        await updateMutation.mutateAsync(data as UpdateUnitFormData);
      } else {
        await createMutation.mutateAsync(data as CreateUnitFormData);
      }
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {isEdit
              ? t("units.editUnit", { defaultValue: "Edit Unit" })
              : t("units.createUnit", { defaultValue: "Create Unit" })}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? t("units.editDescription", {
                  defaultValue: "Update the unit information below.",
                })
              : t("units.createDescription", {
                  defaultValue: "Add a new unit to your inventory.",
                })}
          </DialogDescription>
        </DialogHeader>

        {isEdit && isLoadingUnit ? (
          <div className="flex items-center justify-center py-6">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                        placeholder={t("units.namePlaceholder", {
                          defaultValue: "Enter unit name",
                        })}
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="abbreviation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t("units.abbreviation", {
                        defaultValue: "Abbreviation",
                      })}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("units.abbreviationPlaceholder", {
                          defaultValue: "e.g., kg, lbs, pcs",
                        })}
                        {...field}
                        disabled={isLoading}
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
                  onClick={() => onOpenChange(false)}
                  disabled={isLoading}
                  className="flex-1"
                >
                  {t("common.cancel", { defaultValue: "Cancel" })}
                </Button>
                <Button type="submit" disabled={isLoading} className="flex-1">
                  {isLoading ? (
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
        )}
      </DialogContent>
    </Dialog>
  );
}
