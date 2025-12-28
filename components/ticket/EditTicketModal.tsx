"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketSchema, TicketInput } from "@/lib/ticketSchema";
import { toast } from "@/components/ui/use-toast";

type Props = {
  open: boolean;
  ticket: any;
  onClose: () => void;
  onUpdated: () => void;
};

export default function EditTicketModal({
  open,
  ticket,
  onClose,
  onUpdated,
}: Props) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TicketInput>({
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

  useEffect(() => {
    if (open && ticket) {
      reset({
        title: ticket.title,
        description: ticket.description,
        status: ticket.status,
        priority: ticket.priority,
        assignee: ticket.assignee ?? "",
      });
    }
  }, [open, ticket, reset]);

  const mutation = useMutation({
    mutationFn: async (values: TicketInput) => {
      const res = await fetch(`/api/tickets/${ticket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Update failed");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      queryClient.invalidateQueries({
        queryKey: ["ticket", ticket.id],
      });

      toast({
        title: "Ticket updated",
        description: "Changes saved successfully",
        duration: 1500,
      });

      onUpdated();
      onClose();
    },
    onError: () => {
      toast({
        title: "Update failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
        duration: 1500,
      });
    },
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-3 sm:px-0"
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
              bg-white
              w-full
              max-w-xl
              rounded-xl
              shadow-xl
              max-h-[95vh]
              overflow-y-auto
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative px-4 sm:px-6 pt-5 pb-3">
              <h2 className="text-lg font-semibold">Edit Ticket</h2>
              <p className="text-sm text-gray-500">
                Update the ticket details below
              </p>

              <button
                onClick={onClose}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit((v) => mutation.mutate(v))}
              className="px-4 sm:px-6 pb-6 space-y-4"
            >
              {/* Title */}
              <div>
                <label className="text-sm font-medium">Title</label>
                <input
                  {...register("title")}
                  placeholder="Enter ticket title"
                  className="w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm border border-transparent focus:border-gray-400 outline-none"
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
                  className="w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm resize-none border border-transparent focus:border-gray-400 outline-none"
                />
                {errors.description ? (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.description.message}
                  </p>
                ) : (
                  <p className="text-xs text-gray-500 mt-1">
                    Provide detailed information (min 20 characters)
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
                  className="w-full mt-1 bg-[#F3F3F5] rounded-md px-3 py-2 text-sm border border-transparent focus:border-gray-400 outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave empty if not assigned yet
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="w-full sm:w-auto bg-[#0B0F1A] hover:bg-black text-white px-4 py-2 rounded-md text-sm font-medium cursor-pointer disabled:opacity-60"
                >
                  Update Ticket
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto border px-4 py-2 rounded-md text-sm cursor-pointer hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
