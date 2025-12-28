"use client";

import { useState, useEffect } from "react";
import { useInfiniteTickets } from "@/hooks/useInfiniteTickets";
import { useScroll } from "framer-motion";
import TicketCard from "@/components/ticket/TicketCard";
import CreateTicketModal from "@/components/ticket/CreateTicketModal";
import TicketSkeleton from "@/components/ticket/TicketSkeleton";
import {
  Inbox,
  RefreshCcw,
  Loader2,
} from "lucide-react";


export default function TicketsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("desc");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    isLoading,
    isError,
    refetch,
  } = useInfiniteTickets({
    search: "",
    status,
    sort: "desc",
  });

  const tickets = data?.pages.flatMap((page) => page.data) ?? [];

  const filteredTickets = tickets.filter((ticket: any) => {
    if (!debouncedSearch) return true;

    const q = debouncedSearch.toLowerCase();
    return (
      ticket.title?.toLowerCase().includes(q)
    );
  });

  const sortedTickets = [...filteredTickets].sort((a: any, b: any) => {
    const aTime = a.createdAt?.seconds
      ? a.createdAt.seconds * 1000
      : 0;

    const bTime = b.createdAt?.seconds
      ? b.createdAt.seconds * 1000
      : 0;

    return sort === "asc" ? aTime - bTime : bTime - aTime;
  });



  const { scrollYProgress } = useScroll();
  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (v > 0.9 && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, scrollYProgress]);

  if (isError && !data) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center gap-4">
        <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center">
          <RefreshCcw className="h-6 w-6 text-red-500" />
        </div>

        <h2 className="text-lg font-semibold text-gray-900">
          Failed to load tickets
        </h2>

        <p className="text-sm text-gray-500">
          Something went wrong while fetching tickets.
        </p>

        <button
          onClick={() => {
            refetch(),
              setSearch("");
            setStatus("all");
            setSort("desc");
          }}
          className="px-4 py-2 rounded-md text-sm bg-black text-white cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Support Tickets
          </h1>
          <p className="text-sm text-gray-500">
            {tickets.length} Tickets
          </p>
        </div>

        <CreateTicketModal />

      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center mb-6">
        <div className="flex-1 relative">
          <input
            className="w-full border bg-[#F3F3F5] rounded-md px-10 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-text"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <svg
            className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>

        {/* Status Filter */}
        <div className="relative w-full sm:w-auto">
          <select
            className="w-full appearance-none border bg-[#F3F3F5] font-semibold rounded-md pl-9 pr-8 py-2 text-sm cursor-pointer focus:outline-none"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>

          <svg
            className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 4h18l-7 8v6l-4 2v-8z" />
          </svg>

          <svg
            className="absolute right-2 top-2.5 h-4 w-4 text-gray-400 pointer-events-none"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z" />
          </svg>
        </div>

        {/* Sort */}
        <div className="relative w-full sm:w-auto">
          <select
            className="w-full appearance-none border bg-[#F3F3F5] font-semibold rounded-md px-3 pr-8 py-2 text-sm cursor-pointer focus:outline-none"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>

          <svg
            className="absolute right-2 top-2.5 h-4 w-4 text-gray-400 pointer-events-none"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z" />
          </svg>
        </div>
      </div>

      {!isLoading && filteredTickets.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center px-4">
          <div className="mb-4 h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
            <Inbox className="h-6 w-6 text-gray-400" />
          </div>

          <h3 className="text-base font-semibold text-gray-900">
            No tickets found
          </h3>

          <p className="text-sm text-gray-500 mt-1 max-w-sm">
            Try adjusting your search or filters to find what you’re looking for.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setStatus("all");
              setSort("desc");
            }}
            className="px-4 py-2 mt-2 rounded-md text-sm bg-black text-white cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}


      <div className="space-y-4">
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <TicketSkeleton key={i} />
          ))}

        {!isLoading &&
          sortedTickets.map((ticket: any) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}

        {isFetchingNextPage && (
          <div className="flex justify-center py-4">
            <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
          </div>
        )}

        {isFetchNextPageError && (
          <div className="flex justify-center py-4">
            <button
              onClick={() => fetchNextPage()}
              className="text-sm text-blue-600 hover:underline cursor-pointer"
            >
              Retry loading more
            </button>
          </div>
        )}

        {!hasNextPage && filteredTickets.length > 0 && (
          <p className="text-center text-sm text-gray-400">
            End of results
          </p>
        )}
      </div>

    </div>
  );
}
