import { z } from "zod";

export const ticketSchema = z.object({
  title: z.string().min(5).max(80),
  description: z.string().min(20),
  status: z.enum(["open", "in-progress", "closed"]),
  priority: z.number().min(1).max(5),

  assignee: z.preprocess(
    (v) => (v === "" ? undefined : v),
    z.string().min(2).optional()
  ),
});

export type TicketInput = z.infer<typeof ticketSchema>;
