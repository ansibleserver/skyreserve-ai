import type { BookingStatus, FlightStatus } from "@/types/domain";

export function StatusBadge({ status }: { status: BookingStatus | FlightStatus }) {
  const style =
    status === "On Time" || status === "Confirmed" || status === "Completed"
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
      : status === "Delayed" || status === "Cancelled"
        ? "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
        : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";

  return <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${style}`}>{status}</span>;
}
