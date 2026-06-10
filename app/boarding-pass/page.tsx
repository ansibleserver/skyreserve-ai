"use client";

import Link from "next/link";
import { ArrowLeft, Download, Plane, ShieldCheck } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useHydrated } from "@/lib/use-hydrated";
import { downloadBoardingPass } from "@/services/pdf-service";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";

export default function BoardingPassPage() {
  const hydrated = useHydrated();
  const booking = useReservationStore((state) => state.bookings[0]);
  if (!hydrated) return <main className="min-h-[70vh] bg-slate-50 dark:bg-slate-950" />;
  if (!booking) return <main className="grid min-h-[70vh] place-items-center"><Link href="/search">Book a flight first</Link></main>;
  const flight = flightService.getById(booking.flightId);
  if (!flight) return null;
  const airline = flightService.getAirline(flight.airlineId);
  const origin = flightService.getAirport(flight.originId);
  const destination = flightService.getAirport(flight.destinationId);
  const passenger = booking.passengers[0];
  const qrValue = JSON.stringify({ pnr: booking.pnr, flight: flight.flightNumber, passenger: `${passenger.firstName} ${passenger.lastName}`, seat: passenger.seatNumber });

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><Link href="/confirmation" className="inline-flex items-center gap-2 text-sm font-black text-slate-500 hover:text-indigo-600"><ArrowLeft className="size-4" /> Confirmation</Link><button type="button" onClick={()=>downloadBoardingPass(booking,flight)} className="flex w-fit items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-indigo-500/20"><Download className="size-4" /> Download PDF</button></div>
        <div className="mt-8 overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl">
          <div className="grid lg:grid-cols-[1fr_290px]">
            <div className="p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-5"><div className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-2xl font-black" style={{background:airline.color}}>{airline.logoText}</span><div><p className="text-xl font-black">SkyReserve AI</p><p className="text-xs font-bold uppercase tracking-widest text-indigo-300">Digital boarding pass</p></div></div><div className="text-right"><p className="text-sm text-slate-400">{airline.name}</p><p className="text-lg font-black">{flight.flightNumber}</p></div></div>
              <div className="mt-12 flex items-center"><div><p className="text-5xl font-black">{origin.code}</p><p className="mt-2 text-sm text-slate-400">{origin.city}</p></div><div className="mx-6 flex flex-1 items-center"><span className="h-px flex-1 bg-slate-700" /><Plane className="mx-3 size-6 rotate-90 text-indigo-400" /><span className="h-px flex-1 bg-slate-700" /></div><div className="text-right"><p className="text-5xl font-black">{destination.code}</p><p className="mt-2 text-sm text-slate-400">{destination.city}</p></div></div>
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">{[{label:"Passenger",value:`${passenger.firstName} ${passenger.lastName}`},{label:"Departure",value:flight.departureTime},{label:"Gate",value:flight.gate},{label:"Seat",value:passenger.seatNumber??"--"}].map((item)=><div key={item.label}><p className="text-xs font-black uppercase tracking-widest text-slate-500">{item.label}</p><p className="mt-2 font-black">{item.value}</p></div>)}</div>
            </div>
            <div className="relative border-t border-dashed border-slate-700 bg-white p-7 text-slate-950 lg:border-l lg:border-t-0">
              <div className="absolute -left-4 -top-4 size-8 rounded-full bg-slate-100 dark:bg-slate-950 lg:-left-4 lg:top-10" /><div className="absolute -bottom-4 -left-4 size-8 rounded-full bg-slate-100 dark:bg-slate-950 lg:-left-4 lg:bottom-10" />
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Boarding credential</p><div className="mt-6 flex justify-center"><QRCodeSVG value={qrValue} size={170} level="H" includeMargin /></div><div className="mt-5 text-center"><p className="text-xs font-bold text-slate-400">PNR</p><p className="mt-1 text-2xl font-black tracking-[0.18em] text-indigo-600">{booking.pnr}</p></div><p className="mt-5 flex items-center justify-center gap-2 text-xs font-bold text-emerald-600"><ShieldCheck className="size-4" /> Verified digital ticket</p>
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">Present this QR code at security and the boarding gate. Developed by Dheeraj Pandey.</p>
      </div>
    </main>
  );
}
