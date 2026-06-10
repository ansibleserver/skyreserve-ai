"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Bot, Plane, Sparkles } from "lucide-react";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";

const columns = ["A", "B", "C", "D", "E", "F"];

export default function SeatsPage() {
  const router = useRouter();
  const search = useReservationStore((state) => state.search);
  const flightId = useReservationStore((state) => state.selectedFlightId);
  const selectedSeats = useReservationStore((state) => state.selectedSeats);
  const setSeats = useReservationStore((state) => state.setSeats);
  const flight = flightService.getById(flightId ?? "") ?? flightService.search(search)[0];
  const cabinSeats = flight.seats.filter((seat) => seat.cabin === search.cabin);
  const rows = [...new Set(cabinSeats.map((seat) => seat.row))];
  const recommendations = flightService.getSeatRecommendations(flight, search.passengers, search.cabin).map((seat) => seat.number);

  function toggleSeat(seatNumber: string) {
    if (selectedSeats.includes(seatNumber)) {
      setSeats(selectedSeats.filter((seat) => seat !== seatNumber));
    } else if (selectedSeats.length < search.passengers) {
      setSeats([...selectedSeats, seatNumber]);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href={`/flights/${flight.id}`} className="inline-flex items-center gap-2 text-sm font-black text-slate-500 hover:text-indigo-600"><ArrowLeft className="size-4" /> Flight details</Link>
        <div className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Seat intelligence</p><h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Choose {search.passengers} seat{search.passengers > 1 ? "s" : ""}</h1><p className="mt-2 text-slate-500">{flight.flightNumber} · {search.cabin} · {flight.aircraft}</p></div><div className="flex flex-wrap gap-4 text-xs font-bold text-slate-500"><span className="flex items-center gap-2"><span className="size-4 rounded bg-indigo-50 ring-1 ring-indigo-200 dark:bg-indigo-500/10" />Available</span><span className="flex items-center gap-2"><span className="size-4 rounded bg-indigo-600" />Selected</span><span className="flex items-center gap-2"><span className="size-4 rounded bg-slate-200 dark:bg-slate-700" />Occupied</span></div></div>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_370px]">
          <section className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between bg-slate-950 px-8 py-6 text-white"><div><p className="text-xs font-black uppercase tracking-widest text-indigo-300">Dynamic cabin map</p><p className="mt-1 font-black">{search.cabin}</p></div><Plane className="size-8 -rotate-12 text-indigo-400" /></div>
            <div className="mx-auto max-w-xl px-4 py-10 sm:px-10">
              <div className="mb-5 grid grid-cols-[24px_repeat(3,1fr)_28px_repeat(3,1fr)] gap-2 text-center text-xs font-black text-slate-400 sm:gap-3"><span />{columns.slice(0,3).map((column)=><span key={column}>{column}</span>)}<span />{columns.slice(3).map((column)=><span key={column}>{column}</span>)}</div>
              <div className="space-y-2.5">{rows.map((row)=><div key={row} className="grid grid-cols-[24px_repeat(3,1fr)_28px_repeat(3,1fr)] items-center gap-2 sm:gap-3"><span className="text-center text-xs font-black text-slate-400">{row}</span>{columns.map((column,index)=>{const seat=flight.seats.find((item)=>item.row===row&&item.column===column);if(!seat)return <span key={`${row}${column}`} className={index===3?"col-start-6":""}/>;const selected=selectedSeats.includes(seat.number);const recommended=recommendations.includes(seat.number);return <div key={seat.number} className={index===3?"col-start-6":""}><button type="button" disabled={seat.status==="occupied"} onClick={()=>toggleSeat(seat.number)} title={`${seat.number} · ${seat.features.join(", ") || "Standard"} · ₹${seat.price}`} className={`relative aspect-square w-full rounded-lg border text-xs font-black transition sm:rounded-xl ${seat.status==="occupied"?"cursor-not-allowed border-slate-200 bg-slate-200 text-slate-400 dark:border-slate-700 dark:bg-slate-700":selected?"border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-500/25":recommended?"border-amber-400 bg-amber-50 text-amber-800 ring-2 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300":"border-indigo-200 bg-indigo-50 text-indigo-700 hover:border-indigo-500 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300"}`}>{seat.number}{recommended&&!selected&&<Sparkles className="absolute -right-1 -top-1 size-3 rounded-full bg-amber-400 p-0.5 text-white" />}</button></div>})}</div>)}</div>
            </div>
          </section>
          <aside className="sticky top-24 space-y-5">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white"><div className="flex items-center gap-2 font-black"><Bot className="size-5" /> Smart seat recommendation</div><p className="mt-3 text-sm leading-6 text-indigo-100">These seats keep your group together and balance comfort, aisle access, and price.</p><div className="mt-4 flex flex-wrap gap-2">{recommendations.map((seat)=><span key={seat} className="rounded-full bg-white/15 px-3 py-1 text-sm font-black">{seat}</span>)}</div><button type="button" onClick={()=>setSeats(recommendations)} className="mt-5 w-full rounded-full bg-white px-4 py-2.5 text-sm font-black text-indigo-700">Apply recommendation</button></div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><h2 className="font-black text-slate-950 dark:text-white">Selected seats</h2><div className="mt-4 min-h-12">{selectedSeats.length ? <div className="flex flex-wrap gap-2">{selectedSeats.map((seat)=><span key={seat} className="rounded-xl bg-indigo-100 px-3 py-2 text-sm font-black text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">{seat}</span>)}</div>:<p className="text-sm text-slate-400">Select {search.passengers} seat{search.passengers>1?"s":""} to continue.</p>}</div><button type="button" disabled={selectedSeats.length!==search.passengers} onClick={()=>router.push("/passengers")} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3.5 font-black text-white disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700">Passenger details <ArrowRight className="size-4" /></button></div>
          </aside>
        </div>
      </div>
    </main>
  );
}
