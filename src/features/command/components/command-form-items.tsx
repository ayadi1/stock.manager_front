"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CommandFormValues } from "@/features/command";
import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import CommandFormItem from "./command-form-item";
import CommandItemsTotal from "./command-items-total";

export default function CommandFormItems() {
  const { control, watch } = useFormContext<CommandFormValues>();
  const { append, fields, remove } = useFieldArray({
    control: control,
    name: "items",
  });

  const globalTaxRate = watch("taxRate") ?? 0;

  const addItem = () =>
    append({
      productId: "",
      quantity: 1,
      unitPrice: 0.01,
      taxRate: globalTaxRate,
      index: fields.length,
    });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Command items</h3>
        <Button type="button" size="sm" onClick={addItem}>
          <Plus className="mr-2 h-4 w-4" /> Add item
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">#</TableHead>
            <TableHead className="min-w-[240px]">Product</TableHead>
            <TableHead className="w-28">Qty</TableHead>
            <TableHead className="w-36">Unit price</TableHead>
            <TableHead className="w-32">Tax %</TableHead>
            <TableHead className="w-28 text-right">HT</TableHead>
            <TableHead className="w-28 text-right">TTC</TableHead>
            <TableHead className="w-12 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fields.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} className="text-muted-foreground py-6">
                No items. Use &quot;Add item&quot; to start.
              </TableCell>
            </TableRow>
          )}

          {fields.map((field, index) => {
            return (
              <CommandFormItem
                id={field.id}
                index={index}
                remove={remove}
                key={field.id}
              />
            );
          })}
        </TableBody>
        {fields.length > 0 && <CommandItemsTotal />}
        <TableCaption>
          Adjust quantities, prices, and taxes as needed.
        </TableCaption>
      </Table>
    </div>
  );
}
