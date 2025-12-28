"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { ticketSchema } from "@/lib/ticketSchema";
import { toast } from "@/components/ui/use-toast";

type TicketFormValues = {
  title: string;
  description: string;
  status: string;
  priority: number;
  assignee?: string;
};

export default function CreateTicketModal() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    shouldUnregister: false,
    defaultValues: {
      title: "",
      description: "",
      status: "open",
      priority: 3,
      assignee: "",
    },
  });

  const closeModal = () => {
    reset();
    setOpen(false);
  };

  const mutation = useMutation({
    mutationFn: async (values: TicketFormValues) => {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed to create ticket");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });

      toast({
        title: "Ticket created",
        description: "The ticket has been created successfully.",
        duration: 1500,
      });

      reset();
      setOpen(false);
    },
    onError: () => {
      toast({
        title: "Creation failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
        duration: 1500,
      });
    },
  });

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-[#0B0F1A] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-black transition cursor-pointer"
      >
        + New Ticket
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="
                relative
                w-full
                max-w-3xl
                bg-white
                rounded-xl
                p-4 sm:p-6
                shadow-xl
                max-h-[95vh]
                overflow-y-auto
              "
            >
              {/* Close */}
              <button
                onClick={closeModal}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>

              <h2 className="text-lg font-semibold">
                Create New Ticket
              </h2>

              <form
                onSubmit={handleSubmit((v) => mutation.mutate(v))}
                className="space-y-5 mt-5"
              >
                {/* Title */}
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <input
                    {...register("title")}
                    placeholder="Enter ticket title"
                    className={`w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm
                      ${
                        errors.title
                          ? "border border-red-500"
                          : "border border-transparent"
                      }
                    `}
                  />
                  {errors.title ? (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.title.message}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500 mt-1">
                      Provide a clear and concise title (5–80 characters)
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium">
                    Description
                  </label>
                  <textarea
                    {...register("description")}
                    rows={4}
                    placeholder="Describe the issue in detail"
                    className={`w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm resize-none
                      ${
                        errors.description
                          ? "border border-red-500"
                          : "border border-transparent"
                      }
                    `}
                  />
                  {errors.description ? (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.description.message}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500 mt-1">
                      Describe the issue in detail (minimum 20 characters)
                    </p>
                  )}
                </div>

                {/* Status + Priority */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">
                      Status
                    </label>
                    <select
                      {...register("status")}
                      className="w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm font-semibold cursor-pointer"
                    >
                      <option value="open">Open</option>
                      <option value="in-progress">
                        In Progress
                      </option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">
                      Priority
                    </label>
                    <select
                      {...register("priority", {
                        valueAsNumber: true,
                      })}
                      className="w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm font-semibold cursor-pointer"
                    >
                      <option value={1}>1 - Low</option>
                      <option value={2}>2 - Normal</option>
                      <option value={3}>3 - Medium</option>
                      <option value={4}>4 - High</option>
                      <option value={5}>5 - Critical</option>
                    </select>
                  </div>
                </div>

                {/* Assignee */}
                <div>
                  <label className="text-sm font-medium">
                    Assignee (Optional)
                  </label>
                  <input
                    {...register("assignee")}
                    placeholder="Assign to team member"
                    className={`w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm
                      ${
                        errors.assignee
                          ? "border border-red-500"
                          : "border border-transparent"
                      }
                    `}
                  />
                  {errors.assignee ? (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.assignee.message}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500 mt-1">
                      Leave empty if not assigned yet
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full sm:w-auto bg-[#0B0F1A] hover:bg-black text-white px-4 py-2 rounded-md text-sm font-medium cursor-pointer disabled:opacity-60"
                  >
                    Create Ticket
                  </button>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full sm:w-auto border px-4 py-2 rounded-md text-sm hover:bg-gray-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
