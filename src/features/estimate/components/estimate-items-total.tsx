import { TableCell, TableFooter, TableRow } from "@/components/ui/table";
import { useFormContext } from "react-hook-form";
import type { EstimateFormValues } from "../schemas/estimate.schemas";

export default function EstimateItemsTotal() {
  const { watch } = useFormContext<EstimateFormValues>();
  const globalTaxRate = watch("taxRate") ?? 0;
  const watchedItems = watch("items");
  const sumHt =
    watchedItems?.reduce((acc, item) => {
      const qty = Number(item?.quantity) || 0;
      const unit = Number(item?.unitPrice) || 0;
      return acc + qty * unit;
    }, 0) ?? 0;
  const sumTTC =
    watchedItems?.reduce((acc, item) => {
      const qty = Number(item?.quantity) || 0;
      const unit = Number(item?.unitPrice) || 0;
      const rate = Number(globalTaxRate) || 0;
      const ht = qty * unit;
      const tax = (ht * rate) / 100;
      const ttc = ht + tax;

      return acc + ttc;
    }, 0) ?? 0;

  return (
    <TableFooter>
      <TableRow>
        <TableCell colSpan={5} className="text-right font-medium">
          Subtotal (HT)
        </TableCell>
        <TableCell className="text-right tabular-nums">
          {sumHt.toFixed(2)}
        </TableCell>
        <TableCell className="text-right tabular-nums">
          {sumTTC.toFixed(2)}
        </TableCell>
        <TableCell />
      </TableRow>
    </TableFooter>
  );
}
