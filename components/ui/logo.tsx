import Link from "next/link";
import { Orbit, Plane } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <span className="relative grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
        <Orbit className="absolute size-8 opacity-40" />
        <Plane className="size-5 -rotate-12 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
      {!compact && (
        <span>
          <span className="block text-lg font-black leading-none tracking-tight text-slate-950 dark:text-white">
            SkyReserve <span className="text-indigo-600 dark:text-indigo-400">AI</span>
          </span>
          <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Intelligent aviation
          </span>
        </span>
      )}
    </Link>
  );
}
