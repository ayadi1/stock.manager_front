"use client";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ClientDropdown } from "@/features/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { useCreateEstimate, useUpdateEstimate } from "../hooks/useEstimates";
import EstimateFormItems from "./estimate-form-items";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { createEstimateShema, type EstimateFormValues } from "../schemas/estimate.schemas";
import type { CreateEstimateRequestDto, EstimateByIdResponseDto, UpdateEstimateRequestDto } from "../types/estimate.types";

interface CreateEstimateFormProps {
  mode: "create";
  initialData?: never;
  onCancel?: () => void;
}

interface EditEstimateFormProps {
  mode: "edit";
  initialData: EstimateByIdResponseDto;
  onCancel?: () => void;
}

type EstimateFormProps = CreateEstimateFormProps | EditEstimateFormProps;

export default function EstimateForm({
  initialData,
  onCancel,
  mode,
}: EstimateFormProps) {
  const router = useRouter();
  const t = useTranslations();
  const form = useForm<EstimateFormValues>({
    resolver: zodResolver(createEstimateShema),
    defaultValues:
      mode === "edit" && initialData
        ? {
            clientId: initialData.clientId,
            comment: initialData.comment || "",
            dueDate: new Date().toISOString().split("T")[0],
            footer: initialData.footer || "",
            header: initialData.header || "",
            items: initialData.items.map((item, index) => ({
              index: item.index ?? index,
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              taxRate: item.taxRate,
            })),
            taxRate: initialData.taxRate,
          }
        : {
            clientId: "",
            comment: "",
            dueDate: new Date().toISOString().split("T")[0],
            footer: "",
            header: "",
            items: [],
            taxRate: 0,
          },
  });

  const updateMutation = useUpdateEstimate(form.setError);
  const createMutation = useCreateEstimate(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (data: EstimateFormValues) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data as CreateEstimateRequestDto);
          toast.success(t("estimates.createSuccess"));
          router.push("/dashboard/estimates");
        } catch (error) {
          console.error("Create estimate error:", error);
          toast.error(t("estimates.createError"));
        }
      } else {
        // For edit mode, ensure we have the id
        const updateData: UpdateEstimateRequestDto = initialData
          ? { ...data, id: initialData.id }
          : // Fallback; should always have initialData in edit mode
            ({
              ...(data as CreateEstimateRequestDto),
              id: "",
            } as UpdateEstimateRequestDto);

        try {
          await updateMutation.mutateAsync(updateData);
          toast.success(t("estimates.updateSuccess"));
        } catch (error) {
          console.error("Update estimate error:", error);
          toast.error(t("estimates.updateError"));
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
          {mode === "create" ? t("estimates.addEstimate") : t("estimates.editEstimate")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Estimate Header */}
              <FormField
                control={form.control}
                name="header"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("estimates.estimateHeader")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("estimates.estimateHeaderPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Estimate footer */}
              <FormField
                control={form.control}
                name="footer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("estimates.estimateFooter")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("estimates.estimateFooterPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Estimate dueDate */}
              <FormField
                control={form.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("estimates.estimateDueDate")}</FormLabel>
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
                        placeholder={t("estimates.estimateDueDatePlaceholder")}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Estimate clientId */}
              <FormItem>
                <ClientDropdown
                  control={form.control}
                  name="clientId"
                  label={t("estimates.client")}
                  placeholder={t("estimates.selectClient")}
                />
                <FormMessage />
              </FormItem>

              {/* Estimate taxRate */}
              <FormField
                control={form.control}
                name="taxRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("estimates.taxRate")}</FormLabel>
                    <FormControl>
                      <Select
                        name="taxRate"
                        onValueChange={(value) =>
                          field.onChange(parseInt(value, 10))
                        }
                        value={field.value.toString()}
                      >
                        <SelectTrigger className="w-12/12">
                          <SelectValue placeholder={t("estimates.taxRate")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">0%</SelectItem>
                          <SelectItem value="5">5%</SelectItem>
                          <SelectItem value="10">10%</SelectItem>
                          <SelectItem value="15">15%</SelectItem>
                          <SelectItem value="20">20%</SelectItem>
                          <SelectItem value="25">25%</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Estimate comment */}
              <FormField
                control={form.control}
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("common.fields.comment")}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t("common.fields.commentPlaceholder")}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <EstimateFormItems />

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
                    ? t("estimates.createEstimate")
                    : t("estimates.updateEstimate")}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
