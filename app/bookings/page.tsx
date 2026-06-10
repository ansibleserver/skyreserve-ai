"use client";

import Link from "next/link";
import { CalendarDays, Plane, Plus, Ticket, UsersRound } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { StatusTracker } from "@/features/booking/components/status-tracker";
import { useHydrated } from "@/lib/use-hydrated";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";

export default function BookingsPage() {
  const hydrated = useHydrated();
  const bookings = useReservationStore((state) => state.bookings);
  if (!hydrated) return <main className="min-h-screen bg-slate-50 dark:bg-slate-950" />;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Journey control center</p><h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">My bookings</h1><p className="mt-2 text-slate-500">Track flights, passengers, boarding status, and travel documents.</p></div><Link href="/search" className="flex w-fit items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-black text-white"><Plus className="size-4" /> New booking</Link></div>
        <div className="mt-9 space-y-6">{bookings.map((booking)=>{const flight=flightService.getById(booking.flightId);if(!flight)return null;const airline=flightService.getAirline(flight.airlineId);return <article key={booking.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/50"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl font-black text-white" style={{background:airline.color}}>{airline.logoText}</span><div><p className="font-black">{airline.name}</p><p className="text-xs text-slate-500">{flight.flightNumber} · PNR {booking.pnr}</p></div></div><div className="flex items-center gap-3"><StatusBadge status={flight.status} /><StatusBadge status={booking.status} /></div></div><div className="grid gap-7 p-6 lg:grid-cols-[1.3fr_1fr_auto] lg:items-center"><div className="flex items-center"><div><p className="text-3xl font-black">{flight.originId}</p><p className="text-sm text-slate-500">{flight.departureTime}</p></div><div className="mx-5 flex flex-1 items-center"><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /><Plane className="mx-2 size-4 rotate-90 text-indigo-600" /><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /></div><div className="text-right"><p className="text-3xl font-black">{flight.destinationId}</p><p className="text-sm text-slate-500">{flight.arrivalTime}</p></div></div><div className="grid grid-cols-2 gap-4 text-sm"><div><p className="flex items-center gap-1 text-xs font-black uppercase tracking-wider text-slate-400"><CalendarDays className="size-3.5" />Travel date</p><p className="mt-1 font-black">{flight.departureDate}</p></div><div><p className="flex items-center gap-1 text-xs font-black uppercase tracking-wider text-slate-400"><UsersRound className="size-3.5" />Passengers</p><p className="mt-1 font-black">{booking.passengers.length}</p></div></div><Link href="/boarding-pass" className="flex items-center justify-center gap-2 rounded-full bg-indigo-50 px-5 py-3 text-sm font-black text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"><Ticket className="size-4" /> Boarding pass</Link></div><div className="border-t border-slate-100 px-6 py-5 dark:border-slate-800"><StatusTracker events={booking.statusEvents} /></div></article>})}</div>
      </div>
    </main>
  );
}
