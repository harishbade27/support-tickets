"use client";

import { useToast } from "./use-toast";
import { Toast } from "./toast";

export function Toaster() {
  const { toastState } = useToast();

  if (!toastState) return null;

  return (
    <div
      className="
        fixed top-4 left-1/2 -translate-x-1/2 z-50
        w-full px-4 sm:w-auto sm:px-0
      "
    >
      <Toast {...toastState} />
    </div>
  );
}
