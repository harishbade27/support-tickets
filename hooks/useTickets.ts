"use client";

import { useQuery } from "@tanstack/react-query";

type Params = {
  status: string;
};

export function useTickets({ status }: Params) {
  return useQuery({
    queryKey: ["tickets", status],
    queryFn: async () => {
      const res = await fetch(`/api/tickets?status=${status}`);
      if (!res.ok) {
        throw new Error("Failed to fetch tickets");
      }
      return res.json();
    },
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
}
