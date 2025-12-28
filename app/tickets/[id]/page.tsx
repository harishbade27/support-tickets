"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { format } from "date-fns";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  AlertCircle,
  User,
  CalendarDays,
} from "lucide-react";

import EditTicketModal from "@/components/ticket/EditTicketModal";
import DeleteTicketDialog from "@/components/ticket/DeleteTicketDialog";
import { toast } from "@/components/ui/use-toast";

export default function TicketDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: ticket, isLoading } = useQuery({
    queryKey: ["ticket", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await fetch(`/api/tickets/${id}`);
      if (!res.ok) throw new Error("Failed to fetch ticket");
      return res.json();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/tickets/${ticket.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
    },
    onSuccess: () => {
      toast({
        title: "Ticket deleted",
        description: "The ticket was deleted successfully.",
        duration: 1500,
      });

      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      router.push("/tickets");
    },
    onError: () => {
      toast({
        title: "Delete failed",
        description: "Unable to delete ticket. Try again.",
        variant: "destructive",
        duration: 1500,
      });
    },
  });

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => router.back()}
            className="text-gray-500 hover:text-gray-700 font-semibold"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-lg font-semibold">Ticket Details</h1>
        </div>

        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
        </div>
      </div>
    );
  }

  const createdAt = ticket.createdAt?.seconds
    ? new Date(ticket.createdAt.seconds * 1000)
    : null;

  const updatedAt = ticket.updatedAt?.seconds
    ? new Date(ticket.updatedAt.seconds * 1000)
    : null;

  const displayDate = updatedAt ?? createdAt;
  const displayLabel = updatedAt ? "Updated" : "Created";

  const statusBadge: Record<string, string> = {
    open: "bg-blue-600 text-white",
    "in-progress": "bg-yellow-600 text-white",
    closed: "bg-green-600 text-white",
  };

  const priorityColor =
    ticket.priority <= 2
      ? "text-gray-400"
      : ticket.priority <= 4
        ? "text-yellow-500"
        : "text-red-600";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.back()}
          className="text-gray-500 hover:text-gray-700 font-semibold cursor-pointer"
        >
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-lg font-semibold">Ticket Details</h1>
      </div>

      {/* Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-base font-semibold text-gray-900">
                {ticket.title}
              </h2>

              <span
                className={`text-xs px-3 py-1 rounded-full capitalize ${statusBadge[ticket.status]}`}
              >
                {ticket.status}
              </span>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <AlertCircle size={14} className={priorityColor} />
                Priority {ticket.priority}
              </div>

              <div className="flex items-center gap-1">
                <User size={14} />
                {ticket.assignee ?? "User"}
              </div>

              <div className="flex items-center gap-1">
                <CalendarDays size={14} />
                {displayLabel} {format(displayDate!, "MMMM dd, yyyy")}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end sm:justify-start items-center gap-2">
            <button
              onClick={() => setEditOpen(true)}
              className="border rounded-md p-2 hover:bg-gray-100 cursor-pointer"
            >
              <Pencil size={16} />
            </button>

            <button
              onClick={() => setDeleteOpen(true)}
              className="border border-red-200 text-red-600 rounded-md p-2 hover:bg-red-50 cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          </div>


        </div>
        {/* Description */}
        <div className="mt-1 sm:mt-6">
          <h3 className="text-sm font-medium text-gray-900 mb-1">
            Description
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {ticket.description}
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 mt-6 text-sm">
          <div>
            <p className="text-gray-500">Status</p>
            <p className="font-medium capitalize">{ticket.status}</p>
          </div>

          <div>
            <p className="text-gray-500">Priority</p>
            <p className="font-medium">Level {ticket.priority}</p>
          </div>

          <div>
            <p className="text-gray-500">Assignee</p>
            <p className="font-medium">{ticket.assignee ?? "User"}</p>
          </div>

          <div>
            <p className="text-gray-500">{displayLabel}</p>
            <p className="font-medium">
              {format(displayDate!, "MMMM dd, yyyy")}
            </p>
          </div>
        </div>
      </div>

      {/* Modals */}
      <EditTicketModal
        open={editOpen}
        ticket={ticket}
        onClose={() => setEditOpen(false)}
        onUpdated={() => {
          queryClient.invalidateQueries({ queryKey: ["ticket", id] });
          queryClient.invalidateQueries({ queryKey: ["tickets"] });
        }}
      />

      <DeleteTicketDialog
        open={deleteOpen}
        ticketTitle={ticket.title}
        isPending={deleteMutation.isPending}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => deleteMutation.mutate()}
      />
    </div>
  );
}
