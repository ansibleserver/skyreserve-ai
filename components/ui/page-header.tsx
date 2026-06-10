import type { LucideIcon } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  description,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex items-start gap-4">
      {Icon && (
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
          <Icon className="size-6" />
        </span>
      )}
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-slate-500 dark:text-slate-400">{description}</p>
      </div>
    </div>
  );
}
