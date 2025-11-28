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
import { useCreateBill, useUpdateBill } from "../hooks/useBills";
import { createBillShema, type BillFormValues } from "../schemas/bill.schemas";
import type {
  BillByIdResponseDto,
  CreateBillRequestDto,
  UpdateBillRequestDto,
} from "../types/bill.types";
import BillFormItems from "./bill-form-items";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { getApiValidationErrors } from "@/core/utils";

interface CreateBillFormProps {
  mode: "create";
  initialData?: never;
  onCancel?: () => void;
}

interface EditBillFormProps {
  mode: "edit";
  initialData: BillByIdResponseDto;
  onCancel?: () => void;
}

type BillFormProps = CreateBillFormProps | EditBillFormProps;

export default function BillForm({
  initialData,
  onCancel,
  mode,
}: BillFormProps) {
  const router = useRouter();
  const t = useTranslations();
  const form = useForm<BillFormValues>({
    resolver: zodResolver(createBillShema),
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

  const updateMutation = useUpdateBill(form.setError);
  const createMutation = useCreateBill(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (data: BillFormValues) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data as CreateBillRequestDto);
          toast.success(t("bills.createSuccess"));
          router.push("/dashboard/bills");
        } catch (error) {
          console.error("Create bill error:", error);
          toast.error(t("bills.createError"));
        }
      } else {
        // For edit mode, ensure we have the id
        const updateData: UpdateBillRequestDto = initialData
          ? { ...data, id: initialData.id }
          : // Fallback; should always have initialData in edit mode
            ({
              ...(data as CreateBillRequestDto),
              id: "",
            } as UpdateBillRequestDto);

        try {
          await updateMutation.mutateAsync(updateData, {
            onError: (error) => {
              const validationErrors = getApiValidationErrors(error);
              if (validationErrors) {
                Object.entries(validationErrors).forEach(
                  ([field, messages]) => {
                    if (field === "updateBillRequestDto") {
                      toast.error(messages.join(" "));
                    }
                  },
                );
              }
            },
          });
          toast.success(t("bills.updateSuccess"));
        } catch (error) {
          console.error("Update bill error:", error);
          toast.error(t("bills.updateError"));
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
          {mode === "create" ? t("bills.addBill") : t("bills.editBill")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Bill Header */}
              <FormField
                control={form.control}
                name="header"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("bills.billHeader")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("bills.billHeaderPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Bill footer */}
              <FormField
                control={form.control}
                name="footer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("bills.billFooter")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("bills.billFooterPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Bill dueDate */}
              <FormField
                control={form.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("bills.billDueDate")}</FormLabel>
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
                        placeholder={t("bills.billDueDatePlaceholder")}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Bill clientId */}
              <FormItem>
                <ClientDropdown
                  control={form.control}
                  name="clientId"
                  label={t("bills.client")}
                  placeholder={t("bills.selectClient")}
                />
                <FormMessage />
              </FormItem>

              {/* Bill taxRate */}
              <FormField
                control={form.control}
                name="taxRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("bills.taxRate")}</FormLabel>
                    <FormControl>
                      <Select
                        name="taxRate"
                        onValueChange={(value) =>
                          field.onChange(parseInt(value, 10))
                        }
                        value={field.value.toString()}
                      >
                        <SelectTrigger className="w-12/12">
                          <SelectValue placeholder={t("bills.taxRate")} />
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

              {/* Bill comment */}
              <FormField
                control={form.control}
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("common.fields.comment")}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t("bills.commentPlaceholder")}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <BillFormItems />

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
                    ? t("bills.createBill")
                    : t("bills.updateBill")}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
