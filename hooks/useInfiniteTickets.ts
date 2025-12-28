"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

type Filters = {
  search: string;
  status: string;
  sort: string;
};

export function useInfiniteTickets({
  search,
  status,
  sort,
}: Filters) {
  return useInfiniteQuery({
    queryKey: ["tickets", search, status, sort],

    initialPageParam: null as string | null,

    queryFn: async ({ pageParam }) => {
      const params = new URLSearchParams();

      if (pageParam) params.set("cursor", pageParam);
      if (status) params.set("status", status);
      if (sort) params.set("sort", sort);

      const res = await fetch(`/api/tickets?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch tickets");

      return res.json();
    },

    getNextPageParam: (lastPage) =>
      lastPage.nextCursor ?? undefined,
  });
}
