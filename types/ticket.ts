export type TicketStatus = "open" | "in-progress" | "closed";

export interface Ticket {
  _id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: number;
  assignee?: string;
  createdAt: string;
}
