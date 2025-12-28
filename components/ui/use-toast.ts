import * as React from "react";

type ToastProps = {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
  duration?: number;
};

const listeners: ((toast: ToastProps | null) => void)[] = [];
let timeoutId: NodeJS.Timeout | null = null;


export function toast(toast: ToastProps) {
  listeners.forEach((listener) => listener(toast));

  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  timeoutId = setTimeout(() => {
    listeners.forEach((listener) => listener(null));
  }, toast.duration ?? 2500);
}

export function useToast() {
  const [toastState, setToastState] =
    React.useState<ToastProps | null>(null);

  React.useEffect(() => {
    listeners.push(setToastState);

    return () => {
      const index = listeners.indexOf(setToastState);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  return { toastState };
}
