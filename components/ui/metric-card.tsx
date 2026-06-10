import type { LucideIcon } from "lucide-react";

export function MetricCard({
  label,
  value,
  change,
  icon: Icon,
  accent = "indigo",
}: {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  accent?: "indigo" | "emerald" | "amber" | "rose";
}) {
  const colors = {
    indigo: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
    amber: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
    rose: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
  };
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <span className={`grid size-11 place-items-center rounded-2xl ${colors[accent]}`}><Icon className="size-5" /></span>
        <span className="text-xs font-bold text-emerald-600">{change}</span>
      </div>
      <p className="mt-6 text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-3xl font-black text-slate-950 dark:text-white">{value}</p>
    </article>
  );
}
