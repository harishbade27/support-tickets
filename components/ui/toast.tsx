"use client";

import { cn } from "@/lib/utils";
import { CheckCircle, XCircle } from "lucide-react";

export function Toast({
  title,
  description,
  variant = "default",
}: {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
}) {
  const isError = variant === "destructive";

  return (
    <div
      className={cn(
        `
        flex items-start gap-3
        rounded-lg border p-4 shadow-md bg-white
        w-[calc(100vw-2rem)] sm:min-w-80 sm:max-w-sm
        `,
        isError
          ? "border-red-500"
          : "border-green-500"
      )}
    >
      {/* ICON */}
      <div className="mt-0.5 shrink-0">
        {isError ? (
          <XCircle size={20} className="text-red-500" />
        ) : (
          <CheckCircle size={20} className="text-green-600" />
        )}
      </div>

      {/* TEXT */}
      <div className="flex-1">
        {title && (
          <h3
            className={cn(
              "font-semibold text-sm",
              isError ? "text-red-600" : "text-green-700"
            )}
          >
            {title}
          </h3>
        )}

        {description && (
          <p className="text-sm text-gray-600 mt-0.5">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
