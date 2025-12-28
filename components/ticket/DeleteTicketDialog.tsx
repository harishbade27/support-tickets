"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";

type Props = {
  open: boolean;
  ticketTitle: string;
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
};

export default function DeleteTicketDialog({
  open,
  ticketTitle,
  isPending,
  onClose,
  onConfirm,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4 sm:px-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white w-full max-w-md rounded-xl p-5 sm:p-6 shadow-xl"
          >
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Delete Ticket
            </h3>

            <p className="text-sm text-gray-600">
              Are you sure you want to delete{" "}
              <span className="font-medium text-gray-900">
                {ticketTitle}?
              </span>
            </p>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-5 sm:mt-6">
              <Button
                variant="outline"
                onClick={onClose}
                className="cursor-pointer w-full sm:w-auto"
              >
                Cancel
              </Button>

              <Button
                onClick={onConfirm}
                disabled={isPending}
                className="cursor-pointer bg-red-600 text-white hover:bg-red-700 w-full sm:w-auto"
              >
                Delete
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
