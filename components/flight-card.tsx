"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Heart, Plane, Sparkles } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";
import type { Flight } from "@/types/domain";

export function FlightCard({ flight }: { flight: Flight }) {
  const search = useReservationStore((state) => state.search);
  const favorites = useReservationStore((state) => state.favorites);
  const toggleFavorite = useReservationStore((state) => state.toggleFavorite);
  const selectFlight = useReservationStore((state) => state.selectFlight);
  const airline = flightService.getAirline(flight.airlineId);
  const origin = flightService.getAirport(flight.originId);
  const destination = flightService.getAirport(flight.destinationId);
  const favorite = favorites.includes(flight.id);
  const duration = `${Math.floor(flight.durationMinutes / 60)}h ${flight.durationMinutes % 60}m`;

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      {flight.airlineId === "air-sr" && (
        <div className="flex items-center gap-2 bg-indigo-50 px-6 py-2 text-xs font-black uppercase tracking-wider text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Sparkles className="size-3.5" /> AI recommended
        </div>
      )}
      <div className="grid gap-6 p-6 lg:grid-cols-[1fr_2fr_1fr] lg:items-center">
        <div className="flex items-center gap-4">
          <span className="grid size-13 place-items-center rounded-2xl text-sm font-black text-white" style={{ background: airline.color }}>{airline.logoText}</span>
          <div><h2 className="font-black text-slate-950 dark:text-white">{airline.name}</h2><p className="text-sm text-slate-500">{flight.flightNumber} · {flight.aircraft}</p></div>
        </div>
        <div className="flex items-center">
          <div><p className="text-2xl font-black text-slate-950 dark:text-white">{flight.departureTime}</p><p className="text-sm font-bold text-slate-500">{origin.code}</p></div>
          <div className="mx-5 flex min-w-28 flex-1 flex-col items-center">
            <p className="text-xs font-semibold text-slate-400">{duration}</p>
            <div className="my-2 flex w-full items-center"><span className="size-2 rounded-full bg-indigo-600" /><span className="h-px flex-1 bg-slate-300 dark:bg-slate-700" /><Plane className="size-4 rotate-90 text-indigo-600" /><span className="h-px flex-1 bg-slate-300 dark:bg-slate-700" /><span className="size-2 rounded-full bg-indigo-600" /></div>
            <p className="text-xs font-bold text-emerald-600">{flight.stops === 0 ? "Non-stop" : `${flight.stops} stop`}</p>
          </div>
          <div className="text-right"><p className="text-2xl font-black text-slate-950 dark:text-white">{flight.arrivalTime}</p><p className="text-sm font-bold text-slate-500">{destination.code}</p></div>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-5 lg:block lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0 lg:text-right dark:border-slate-800">
          <div><p className="text-xs font-semibold text-slate-400">from</p><p className="text-2xl font-black text-slate-950 dark:text-white">₹{flight.fares[search.cabin].toLocaleString("en-IN")}</p></div>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button type="button" onClick={() => toggleFavorite(flight.id)} className={`grid size-10 place-items-center rounded-full border ${favorite ? "border-rose-200 bg-rose-50 text-rose-600 dark:bg-rose-500/10" : "border-slate-200 text-slate-400 dark:border-slate-700"}`} aria-label="Toggle favorite"><Heart className={`size-4 ${favorite ? "fill-current" : ""}`} /></button>
            <Link href={`/flights/${flight.id}`} onClick={() => selectFlight(flight.id)} className="flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-black text-white hover:bg-indigo-700">View <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-5 border-t border-slate-100 bg-slate-50/60 px-6 py-3 text-xs font-bold text-slate-500 dark:border-slate-800 dark:bg-slate-950/50">
        <StatusBadge status={flight.status} /><span className="flex items-center gap-1.5"><Clock3 className="size-3.5 text-indigo-500" /> Delay risk {flight.delayRisk}%</span><span>{flight.baggage}</span>
      </div>
    </article>
  );
}
