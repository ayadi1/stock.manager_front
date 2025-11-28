"use client";

import { type SweetAlertIcon } from "sweetalert2";
import Swal from "sweetalert2";

type Props = {
  title?: string;
  message?: string;
  icon?: SweetAlertIcon;
  t: (key: string) => string;
};

/**
 * Displays a confirmation alert dialog using SweetAlert2.
 *
 * @param props - Optional properties for the confirmation alert
 * @returns
 */
export default async function confirmAlert(props: Props) {
  const { title, message, icon = "warning" as SweetAlertIcon, t } = props;

  return Swal.fire({
    title: title ?? t?.("common.areYouSure"),
    text: message ?? t?.("common.youWontBeAbleToRevert"),
    icon: icon,
    showCancelButton: true,
    confirmButtonText: t?.("yes"),
    cancelButtonText: t?.("no"),
    backdrop: true,
  });
}
