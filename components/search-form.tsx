"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRightLeft, CalendarDays, MapPin, Search, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { airports } from "@/data/mock-database";
import { useReservationStore } from "@/store/reservation-store";
import type { SearchCriteria } from "@/types/domain";

const searchSchema = z.object({
  originId: z.string().min(1),
  destinationId: z.string().min(1),
  departureDate: z.string().min(1, "Select a departure date"),
  returnDate: z.string().optional(),
  passengers: z.number().min(1).max(6),
  cabin: z.enum(["Economy", "Premium Economy", "Business"]),
  tripType: z.enum(["One way", "Round trip"]),
}).refine((data) => data.originId !== data.destinationId, {
  message: "Origin and destination must be different",
  path: ["destinationId"],
});

export function SearchForm({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const search = useReservationStore((state) => state.search);
  const setSearch = useReservationStore((state) => state.setSearch);
  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm<SearchCriteria>({
    resolver: zodResolver(searchSchema),
    defaultValues: search,
  });
  const origin = useWatch({ control, name: "originId" });
  const destination = useWatch({ control, name: "destinationId" });
  const tripType = useWatch({ control, name: "tripType" });

  function submit(values: SearchCriteria) {
    setSearch(values);
    router.push("/search");
  }

  const field = "w-full bg-transparent text-sm font-black text-slate-900 outline-none dark:text-white";
  const box = "flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70";

  return (
    <form onSubmit={handleSubmit(submit)} className={`rounded-3xl border border-white/60 bg-white p-3 shadow-2xl shadow-slate-950/10 dark:border-slate-700 dark:bg-slate-900 ${compact ? "lg:rounded-2xl lg:shadow-lg" : ""}`}>
      <div className="mb-2 flex gap-2 px-2">
        {(["One way", "Round trip"] as const).map((type) => (
          <label key={type} className={`cursor-pointer rounded-full px-4 py-2 text-xs font-black ${tripType === type ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300" : "text-slate-400"}`}>
            <input type="radio" value={type} {...register("tripType")} className="sr-only" />{type}
          </label>
        ))}
      </div>
      <div className={`grid gap-2 ${tripType === "Round trip" ? "lg:grid-cols-[1fr_auto_1fr_1fr_1fr_.8fr_auto]" : "lg:grid-cols-[1fr_auto_1fr_1fr_.8fr_auto]"} lg:items-center`}>
        <label className={box}><MapPin className="size-5 shrink-0 text-indigo-600" /><span className="min-w-0 flex-1"><span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">From</span><select {...register("originId")} className={field}>{airports.map((airport) => <option key={airport.id} value={airport.id}>{airport.city} ({airport.code})</option>)}</select></span></label>
        <button type="button" onClick={() => { setValue("originId", destination); setValue("destinationId", origin); }} className="mx-2 hidden size-9 place-items-center rounded-full border border-slate-200 text-slate-500 lg:grid dark:border-slate-700" aria-label="Swap route"><ArrowRightLeft className="size-4" /></button>
        <label className={box}><MapPin className="size-5 shrink-0 text-violet-500" /><span className="min-w-0 flex-1"><span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">To</span><select {...register("destinationId")} className={field}>{airports.map((airport) => <option key={airport.id} value={airport.id}>{airport.city} ({airport.code})</option>)}</select></span></label>
        <label className={box}><CalendarDays className="size-5 shrink-0 text-indigo-600" /><span className="min-w-0 flex-1"><span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">Depart</span><input type="date" {...register("departureDate")} className={field} /></span></label>
        {tripType === "Round trip" && <label className={box}><CalendarDays className="size-5 shrink-0 text-violet-500" /><span className="min-w-0 flex-1"><span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">Return</span><input type="date" {...register("returnDate")} className={field} /></span></label>}
        <label className={box}><Users className="size-5 shrink-0 text-indigo-600" /><span className="min-w-0 flex-1"><span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">Travellers</span><span className="flex gap-2"><select {...register("passengers", { valueAsNumber: true })} className={field}>{[1,2,3,4,5,6].map((count) => <option key={count} value={count}>{count} {count === 1 ? "Adult" : "Adults"}</option>)}</select><select {...register("cabin")} className={`${field} hidden xl:block`}><option>Economy</option><option>Premium Economy</option><option>Business</option></select></span></span></label>
        <button type="submit" className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 font-black text-white shadow-lg shadow-indigo-500/25"><Search className="size-5" />Search</button>
      </div>
      {errors.destinationId && <p className="px-4 pt-2 text-xs font-bold text-rose-600">{errors.destinationId.message}</p>}
    </form>
  );
}
