/* eslint-disable @typescript-eslint/ban-ts-comment */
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
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateCommand, useUpdateCommand } from "../hooks/useCommands";
import {
  createCommandShema,
  type CommandFormValues,
} from "../schemas/command.schemas";
import {
  CommandType,
  type CommandByIdResponseDto,
  type CreateCommandRequestDto,
  type UpdateCommandRequestDto,
} from "../types/command.types";
import CommandFormItems from "./command-form-items";

interface CreateCommandFormProps {
  mode: "create";
  initialData?: never;
  onCancel?: () => void;
}

interface EditCommandFormProps {
  mode: "edit";
  initialData: CommandByIdResponseDto;
  onCancel?: () => void;
}

type CommandFormProps = CreateCommandFormProps | EditCommandFormProps;

export default function CommandForm({
  initialData,
  onCancel,
  mode,
}: CommandFormProps) {
  const router = useRouter();
  const t = useTranslations();
  const form = useForm<CommandFormValues>({
    resolver: zodResolver(createCommandShema),
    defaultValues:
      mode === "edit" && initialData
        ? {
            commandDate: new Date().toISOString().split("T")[0],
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
            commandType: initialData.type as CommandType,
          }
        : {
            commandDate: new Date().toISOString().split("T")[0],
            clientId: "",
            comment: "",
            dueDate: new Date().toISOString().split("T")[0],
            footer: "",
            header: "",
            items: [],
            taxRate: 0,
            commandType: CommandType.PURCHASE,
          },
  });

  const updateMutation = useUpdateCommand(form.setError);
  const createMutation = useCreateCommand(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (data: CommandFormValues) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data as CreateCommandRequestDto);
          toast.success(t("commands.createSuccess"));
          router.push("/dashboard/commands");
        } catch (error) {
          console.error("Create command error:", error);
          toast.error(t("commands.createError"));
        }
      } else {
        // For edit mode, ensure we have the id
        //@ts-expect-error
        const updateData: UpdateCommandRequestDto = {
          ...data,
          id: initialData.id,
        };

        try {
          await updateMutation.mutateAsync(updateData);
          toast.success(t("commands.updateSuccess"));
        } catch (error) {
          console.error("Update command error:", error);
          toast.error(t("commands.updateError"));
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
            ? t("commands.addCommand")
            : t("commands.editCommand")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Command Header */}
              <FormField
                control={form.control}
                name="header"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("commands.commandHeader")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("commands.commandHeaderPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* command CommandType */}

              {/* Command footer */}
              <FormField
                control={form.control}
                name="commandType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("commands.commandType")}</FormLabel>
                    <FormControl>
                      <Select
                        name="commandType"
                        onValueChange={(value) =>
                          field.onChange(value as CommandType)
                        }
                        value={field.value as CommandType}
                      >
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t("commands.selectCommandType")}
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={CommandType.PURCHASE}>
                            {t("commands.commandTypePurchase")}
                          </SelectItem>
                          <SelectItem value={CommandType.SALE}>
                            {t("commands.commandTypeSale")}
                          </SelectItem>
                          <SelectItem value={CommandType.RETURN}>
                            {t("commands.commandTypeReturn")}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Command footer */}
              <FormField
                control={form.control}
                name="footer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("commands.commandFooter")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("commands.commandFooterPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Command dueDate */}
              <FormField
                control={form.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("commands.commandDueDate")}</FormLabel>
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
                        placeholder={t("commands.commandDueDatePlaceholder")}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Command clientId */}
              <FormItem>
                <ClientDropdown
                  control={form.control}
                  name="clientId"
                  label={t("commands.client")}
                  placeholder={t("commands.selectClient")}
                />
                <FormMessage />
              </FormItem>

              {/* Command taxRate */}
              <FormField
                control={form.control}
                name="taxRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("commands.taxRate")}</FormLabel>
                    <FormControl>
                      <Select
                        name="taxRate"
                        onValueChange={(value) =>
                          field.onChange(parseInt(value, 10))
                        }
                        value={field.value.toString()}
                      >
                        <SelectTrigger className="w-12/12">
                          <SelectValue placeholder={t("commands.taxRate")} />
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

              {/* Command comment */}
              <FormField
                control={form.control}
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("common.fields.comment")}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t("commands.commentPlaceholder")}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <CommandFormItems />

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
                    ? t("commands.createCommand")
                    : t("commands.updateCommand")}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
