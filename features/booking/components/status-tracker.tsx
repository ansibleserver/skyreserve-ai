import { Check } from "lucide-react";
import type { StatusEvent } from "@/types/domain";

export function StatusTracker({ events }: { events: StatusEvent[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-4">
      {events.map((event, index) => (
        <div key={event.label} className="relative">
          {index < events.length - 1 && <span className={`absolute left-5 top-5 hidden h-0.5 w-[calc(100%+1rem)] sm:block ${event.complete ? "bg-emerald-400" : "bg-slate-200 dark:bg-slate-700"}`} />}
          <div className="relative flex items-start gap-3 sm:block">
            <span className={`grid size-10 shrink-0 place-items-center rounded-full border-4 border-white dark:border-slate-900 ${event.complete ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-400 dark:bg-slate-700"}`}>{event.complete ? <Check className="size-4" /> : index + 1}</span>
            <div className="sm:mt-3"><p className="text-sm font-black text-slate-900 dark:text-white">{event.label}</p><p className="mt-1 text-xs text-slate-400">{event.timestamp}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
