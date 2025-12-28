export default function TicketSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-5 py-4 animate-pulse">
      {/* Title */}
      <div className="h-4 bg-gray-200 rounded w-3/4 sm:w-2/3 mb-2" />

      {/* Description */}
      <div className="h-3 bg-gray-200 rounded w-full mb-1" />
      <div className="h-3 bg-gray-200 rounded w-11/12 sm:w-5/6" />

      {/* Meta row */}
      <div className="flex flex-wrap gap-3 sm:gap-4 mt-4">
        <div className="h-3 bg-gray-200 rounded w-20" />
        <div className="h-3 bg-gray-200 rounded w-24" />
        <div className="h-3 bg-gray-200 rounded w-28" />
      </div>
    </div>
  );
}
