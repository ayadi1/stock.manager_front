import { type BillStatus, billStatusColors } from "../types/bill.types";

type Props = {
  status: BillStatus;
};

export default function BillStatusBadge(props: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${billStatusColors[props.status]}`}
    >
      {props.status}
    </span>
  );
}
