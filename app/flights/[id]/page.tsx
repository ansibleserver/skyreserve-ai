"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck, Bot, BriefcaseBusiness, Clock3, Plane, PlugZap, Utensils, Wifi } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";

export default function FlightDetailsPage() {
  const params = useParams<{ id: string }>();
  const flight = flightService.getById(params.id);
  const search = useReservationStore((state) => state.search);
  const selectFlight = useReservationStore((state) => state.selectFlight);
  if (!flight) return <main className="grid min-h-[70vh] place-items-center"><p className="font-black">Flight not found</p></main>;
  const airline = flightService.getAirline(flight.airlineId);
  const origin = flightService.getAirport(flight.originId);
  const destination = flightService.getAirport(flight.destinationId);
  const recommendation = flight.delayRisk < 20 ? "Excellent operational reliability and a strong fare for this departure window." : "Good value, with a moderate chance of a short operational delay.";

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/search" className="inline-flex items-center gap-2 text-sm font-black text-slate-500 hover:text-indigo-600"><ArrowLeft className="size-4" /> Back to results</Link>
        <section className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="bg-slate-950 p-7 text-white sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-5"><div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-2xl font-black text-white" style={{background:airline.color}}>{airline.logoText}</span><div><p className="text-xl font-black">{airline.name}</p><p className="text-sm text-slate-400">{flight.flightNumber} · {flight.aircraft}</p></div></div><StatusBadge status={flight.status} /></div>
            <div className="mt-10 flex items-center">
              <div><p className="text-5xl font-black">{origin.code}</p><p className="mt-2 text-sm text-slate-400">{origin.city} · {flight.terminal}</p><p className="mt-3 text-2xl font-black">{flight.departureTime}</p></div>
              <div className="mx-6 flex flex-1 flex-col items-center"><p className="text-xs font-bold text-slate-400">{Math.floor(flight.durationMinutes/60)}h {flight.durationMinutes%60}m</p><div className="my-3 flex w-full items-center"><span className="size-2 rounded-full bg-indigo-400" /><span className="h-px flex-1 bg-slate-700" /><Plane className="mx-3 size-6 rotate-90 text-indigo-400" /><span className="h-px flex-1 bg-slate-700" /><span className="size-2 rounded-full bg-indigo-400" /></div><p className="text-xs font-bold text-emerald-400">Non-stop</p></div>
              <div className="text-right"><p className="text-5xl font-black">{destination.code}</p><p className="mt-2 text-sm text-slate-400">{destination.city} · {flight.terminal}</p><p className="mt-3 text-2xl font-black">{flight.arrivalTime}</p></div>
            </div>
          </div>
          <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_340px]">
            <div>
              <h2 className="text-xl font-black text-slate-950 dark:text-white">Flight experience</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">{[{icon:Wifi,label:"High-speed Wi-Fi"},{icon:PlugZap,label:"In-seat power"},{icon:Utensils,label:"Meal service"},{icon:BriefcaseBusiness,label:flight.baggage}].map((item)=><div key={item.label} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><item.icon className="size-5 text-indigo-600" /><span className="text-sm font-bold text-slate-700 dark:text-slate-200">{item.label}</span></div>)}</div>
              <div className="mt-7 rounded-2xl border border-indigo-200 bg-indigo-50 p-5 dark:border-indigo-500/30 dark:bg-indigo-500/10"><div className="flex items-center gap-2 font-black text-indigo-800 dark:text-indigo-300"><Bot className="size-5" /> AI flight assessment</div><p className="mt-2 text-sm leading-6 text-indigo-700 dark:text-indigo-200">{recommendation}</p><div className="mt-4 flex gap-4 text-xs font-black text-indigo-700 dark:text-indigo-300"><span className="flex items-center gap-1"><Clock3 className="size-3.5" /> {flight.delayRisk}% delay risk</span><span className="flex items-center gap-1"><BadgeCheck className="size-3.5" /> {airline.rating}/5 airline rating</span></div></div>
            </div>
            <aside className="rounded-3xl border border-slate-200 p-6 dark:border-slate-700">
              <p className="text-sm font-bold text-slate-500">Total for {search.passengers} traveller{search.passengers>1?"s":""}</p><p className="mt-2 text-4xl font-black text-slate-950 dark:text-white">₹{(flight.fares[search.cabin]*search.passengers).toLocaleString("en-IN")}</p><p className="mt-1 text-xs text-slate-400">Taxes calculated at checkout</p>
              <div className="my-6 h-px bg-slate-100 dark:bg-slate-800" /><p className="text-sm font-bold text-slate-500">{flight.inventory[search.cabin]} seats remaining in {search.cabin}</p>
              <Link href="/seats" onClick={()=>selectFlight(flight.id)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3.5 font-black text-white shadow-lg shadow-indigo-500/20">Choose seats <ArrowRight className="size-4" /></Link>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
