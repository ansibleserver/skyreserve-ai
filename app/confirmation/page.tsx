"use client";

import Link from "next/link";
import { ArrowRight, Check, Mail, Plane, Ticket } from "lucide-react";
import { StatusTracker } from "@/features/booking/components/status-tracker";
import { useHydrated } from "@/lib/use-hydrated";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";

export default function ConfirmationPage() {
  const hydrated = useHydrated();
  const bookings = useReservationStore((state) => state.bookings);
  const booking = hydrated ? bookings[0] : undefined;
  if (!hydrated) return <main className="min-h-[70vh] bg-slate-50 dark:bg-slate-950" />;
  if (!booking) return <main className="grid min-h-[70vh] place-items-center"><Link href="/search" className="rounded-full bg-indigo-600 px-6 py-3 font-black text-white">Start a booking</Link></main>;
  const flight = flightService.getById(booking.flightId);
  if (!flight) return null;
  const airline = flightService.getAirline(flight.airlineId);

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center"><span className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15"><Check className="size-10 stroke-[3]" /></span><p className="mt-6 text-xs font-black uppercase tracking-[0.22em] text-emerald-600">Booking confirmed</p><h1 className="mt-2 text-5xl font-black tracking-tight text-slate-950 dark:text-white">Your journey is ready.</h1><p className="mt-3 text-slate-500">PNR <strong className="text-indigo-600">{booking.pnr}</strong> · Confirmation sent to {booking.passengers[0]?.email}</p></div>
        <section className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-5 bg-slate-950 p-7 text-white"><div className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-2xl bg-indigo-600"><Plane className="size-6 -rotate-12" /></span><div><p className="font-black">{airline.name}</p><p className="text-sm text-slate-400">{flight.flightNumber} · {flight.aircraft}</p></div></div><div className="text-right"><p className="text-xs font-black uppercase tracking-widest text-indigo-300">Amount paid</p><p className="mt-1 text-2xl font-black">₹{booking.fare.total.toLocaleString("en-IN")}</p></div></div>
          <div className="p-7 sm:p-9">
            <div className="flex items-center"><div><p className="text-4xl font-black">{flight.originId}</p><p className="mt-2 text-xl font-black">{flight.departureTime}</p></div><div className="mx-6 flex flex-1 items-center"><span className="h-px flex-1 border-t border-dashed border-slate-300 dark:border-slate-700" /><Plane className="mx-3 size-5 rotate-90 text-indigo-600" /><span className="h-px flex-1 border-t border-dashed border-slate-300 dark:border-slate-700" /></div><div className="text-right"><p className="text-4xl font-black">{flight.destinationId}</p><p className="mt-2 text-xl font-black">{flight.arrivalTime}</p></div></div>
            <div className="my-8 h-px bg-slate-100 dark:bg-slate-800" /><div className="grid gap-4 sm:grid-cols-2">{booking.passengers.map((passenger)=><div key={passenger.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><div><p className="font-black">{passenger.firstName} {passenger.lastName}</p><p className="text-sm text-slate-500">Passenger</p></div><span className="rounded-xl bg-indigo-100 px-3 py-2 font-black text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">Seat {passenger.seatNumber}</span></div>)}</div>
          </div>
        </section>
        <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900"><h2 className="mb-6 text-lg font-black">Booking status</h2><StatusTracker events={booking.statusEvents} /></section>
        <div className="mt-6 grid gap-4 sm:grid-cols-2"><Link href="/boarding-pass" className="flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 font-black text-white"><Ticket className="size-4" /> View boarding pass <ArrowRight className="size-4" /></Link><Link href="/bookings" className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 font-black text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-white">Manage booking</Link></div>
        <p className="mt-7 flex items-center justify-center gap-2 text-sm text-slate-500"><Mail className="size-4 text-indigo-600" /> Keep your PNR available for all travel updates.</p>
      </div>
    </main>
  );
}
