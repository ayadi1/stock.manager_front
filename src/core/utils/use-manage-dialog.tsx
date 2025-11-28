"use client";

import { useCallback, useState } from "react";

const useManageDialog = (defaultValues?: boolean) => {
  const [open, setOpen] = useState(defaultValues ?? false);

  const handleOpenDialog = useCallback(() => setOpen(true), []);
  const handleCloseDialog = useCallback(() => setOpen(false), []);
  const toggleDialog = useCallback(() => setOpen((prev) => !prev), []);

  const resetDialog = useCallback(
    () => setOpen(defaultValues ?? false),
    [defaultValues],
  );

  return {
    open,
    handleOpenDialog,
    handleCloseDialog,
    toggleDialog,
    resetDialog,
  };
};

export default useManageDialog;
