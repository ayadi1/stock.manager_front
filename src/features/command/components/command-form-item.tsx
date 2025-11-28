"use client";

import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { TableCell, TableRow } from "@/components/ui/table";
import { ProductDropdown } from "@/features/products";
import { Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useFormContext, type UseFieldArrayRemove } from "react-hook-form";
import type { CommandFormValues } from "../schemas/command.schemas";

type Props = {
  id: string;
  index: number;
  remove: UseFieldArrayRemove;
};

export default function CommandFormItem(props: Props) {
  const { index, id, remove } = props;
  const { control, watch, setValue } = useFormContext<CommandFormValues>();
  const globalTaxRate = watch("taxRate") ?? 0;
  const row = watch(`items.${index}`);
  const ht = (row?.quantity ?? 0) * (row?.unitPrice ?? 0);
  const ttc = ht + (ht * globalTaxRate) / 100;

  useEffect(() => {
    setValue(`items.${index}.taxRate`, globalTaxRate);
  }, [globalTaxRate, index, setValue]);

  return (
    <TableRow key={id}>
      <TableCell>{index + 1}</TableCell>
      <TableCell className="min-w-[240px]">
        <ProductDropdown
          control={control}
          name={`items.${index}.productId`}
          label=""
          placeholder="Select a product..."
          className="mb-0"
          showSku={false}
        />
      </TableCell>
      <TableCell>
        <FormField
          control={control}
          name={`items.${index}.quantity`}
          render={({ field, fieldState }) => (
            <FormItem className="mb-0">
              <FormControl>
                <Input
                  type="number"
                  min={1}
                  step={1}
                  value={typeof field.value === "number" ? field.value : 0}
                  onChange={(e) => {
                    const val = e.currentTarget.value;
                    field.onChange(
                      val === "" ? "" : e.currentTarget.valueAsNumber,
                    );
                  }}
                  className={
                    fieldState.error ? "border-destructive" : undefined
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </TableCell>
      <TableCell>
        <FormField
          control={control}
          name={`items.${index}.unitPrice`}
          render={({ field, fieldState }) => (
            <FormItem className="mb-0">
              <FormControl>
                <Input
                  type="number"
                  value={typeof field.value === "number" ? field.value : 0}
                  onChange={(e) => {
                    const val = e.currentTarget.value;
                    field.onChange(
                      val === "" ? "" : e.currentTarget.valueAsNumber,
                    );
                  }}
                  className={
                    fieldState.error ? "border-destructive" : undefined
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </TableCell>
      <TableCell>{globalTaxRate}</TableCell>
      <TableCell className="text-right tabular-nums">
        {ht.toFixed(2)}
      </TableCell>
      <TableCell className="text-right tabular-nums">
        {ttc.toFixed(2)}
      </TableCell>
      <TableCell className="text-right">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => remove(index)}
          aria-label={`Remove item ${index + 1}`}
        >
          <Trash2 className="text-destructive h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}
