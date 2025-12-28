"use client";

import Link from "next/link";
import { format } from "date-fns";
import {
  AlertCircle,
  User,
  CalendarDays,
} from "lucide-react";

type TicketCardProps = {
  ticket: any;
};

export default function TicketCard({ ticket }: TicketCardProps) {
  const statusMap: Record<
    string,
    { label: string; className: string }
  > = {
    open: {
      label: "open",
      className: "bg-blue-600 text-white",
    },
    "in-progress": {
      label: "in progress",
      className: "bg-yellow-500 text-white",
    },
    closed: {
      label: "closed",
      className: "bg-green-600 text-white",
    },
  };

  const priorityColor =
    ticket.priority <= 2
      ? "text-gray-400"
      : ticket.priority <= 4
      ? "text-yellow-500"
      : "text-red-600";

  const createdAt =
    ticket.createdAt?.seconds
      ? new Date(ticket.createdAt.seconds * 1000)
      : null;

  const updatedAt =
    ticket.updatedAt?.seconds
      ? new Date(ticket.updatedAt.seconds * 1000)
      : null;

      const displayDate = updatedAt ?? createdAt;

  return (
    <Link href={`/tickets/${ticket.id}`} className="block">
      <div
        className="
          bg-white
          border border-gray-200
          rounded-xl
          px-5 py-4
          hover:shadow-sm
          transition
          cursor-pointer
        "
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-gray-900 leading-snug">
              {ticket.title}
            </h3>

            <p className="text-sm text-gray-500 line-clamp-2">
              {ticket.description}
            </p>
          </div>

          <span
            className={`
              shrink-0
              text-xs
              px-3 py-1
              rounded-full
              font-medium
              capitalize
              ${statusMap[ticket.status]?.className}
            `}
          >
            {statusMap[ticket.status]?.label}
          </span>
        </div>

        <div className="flex items-center gap-5 mt-4 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <AlertCircle
              size={14}
              className={priorityColor}
            />
            <span>
              Priority {ticket.priority}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <User size={14} />
            <span>{ticket.assignee ?? "User"}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <CalendarDays size={14} />
            <span>
              {format(displayDate!, "MMM dd, yyyy")}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
