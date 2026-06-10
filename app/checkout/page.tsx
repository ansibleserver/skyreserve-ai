"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgePercent, Check, CreditCard, LockKeyhole, Plane, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { coupons } from "@/data/mock-database";
import { bookingService } from "@/services/booking-service";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";
import type { Payment } from "@/types/domain";

export default function CheckoutPage() {
  const router = useRouter();
  const flightId = useReservationStore((state) => state.selectedFlightId);
  const search = useReservationStore((state) => state.search);
  const passengers = useReservationStore((state) => state.passengers);
  const couponCode = useReservationStore((state) => state.couponCode);
  const setCoupon = useReservationStore((state) => state.setCoupon);
  const createBooking = useReservationStore((state) => state.createBooking);
  const flight = flightService.getById(flightId ?? "") ?? flightService.search(search)[0];
  const [couponInput,setCouponInput]=useState(couponCode);
  const [method,setMethod]=useState<Payment["method"]>("Card");
  const [processing,setProcessing]=useState(false);
  const fare=bookingService.calculateFare(flight,search.cabin,passengers,couponCode);
  const couponValid=!!coupons.find((coupon)=>coupon.code===couponCode&&fare.baseFare>=coupon.minimumFare);

  function pay() {
    setProcessing(true);
    createBooking(flight,method);
    router.push("/confirmation");
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/passengers" className="inline-flex items-center gap-2 text-sm font-black text-slate-500 hover:text-indigo-600"><ArrowLeft className="size-4" /> Passenger details</Link>
        <div className="mt-6"><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Secure checkout</p><h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Review and pay</h1><p className="mt-2 text-slate-500">One final review before your booking is confirmed.</p></div>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_390px]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between"><div><p className="text-sm font-black text-indigo-600">{flightService.getAirline(flight.airlineId).name}</p><h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white">{flight.flightNumber}</h2></div><Plane className="size-7 -rotate-12 text-indigo-600" /></div>
              <div className="mt-6 flex items-center"><div><p className="text-3xl font-black">{flight.originId}</p><p className="text-sm text-slate-500">{flight.departureTime}</p></div><div className="mx-5 flex flex-1 items-center"><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /><Plane className="mx-3 size-4 rotate-90 text-indigo-600" /><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /></div><div className="text-right"><p className="text-3xl font-black">{flight.destinationId}</p><p className="text-sm text-slate-500">{flight.arrivalTime}</p></div></div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{passengers.map((passenger)=><div key={passenger.id} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="font-black">{passenger.firstName} {passenger.lastName}</p><p className="mt-1 text-sm text-slate-500">{search.cabin} · Seat {passenger.seatNumber}</p></div>)}</div>
            </section>
            <section className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900"><h2 className="flex items-center gap-2 text-lg font-black"><CreditCard className="size-5 text-indigo-600" /> Payment method</h2><div className="mt-5 grid gap-3 sm:grid-cols-3">{(["Card","UPI","Net Banking"] as const).map((item)=><button key={item} type="button" onClick={()=>setMethod(item)} className={`rounded-2xl border p-4 text-left text-sm font-black ${method===item?"border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10":"border-slate-200 dark:border-slate-700"}`}>{item}{method===item&&<Check className="mt-3 size-4" />}</button>)}</div><div className="mt-5 grid gap-4 sm:grid-cols-2"><input placeholder={method==="Card"?"Card number":"Account / UPI ID"} className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold outline-none dark:border-slate-700 dark:bg-slate-950" /><input placeholder={method==="Card"?"MM/YY  CVV":"Registered mobile number"} className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold outline-none dark:border-slate-700 dark:bg-slate-950" /></div></section>
          </div>
          <aside className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-black">Fare breakdown</h2><div className="mt-5 space-y-3 text-sm text-slate-500"><div className="flex justify-between"><span>Base fare × {passengers.length}</span><span className="font-bold text-slate-900 dark:text-white">₹{fare.baseFare.toLocaleString("en-IN")}</span></div><div className="flex justify-between"><span>Taxes</span><span>₹{fare.taxes.toLocaleString("en-IN")}</span></div><div className="flex justify-between"><span>Seat fees</span><span>₹{fare.seatFees.toLocaleString("en-IN")}</span></div><div className="flex justify-between"><span>Convenience fee</span><span>₹{fare.convenienceFee}</span></div>{fare.discount>0&&<div className="flex justify-between font-black text-emerald-600"><span>Coupon discount</span><span>-₹{fare.discount.toLocaleString("en-IN")}</span></div>}</div>
            <div className="my-6 h-px bg-slate-100 dark:bg-slate-800" />
            <div className="flex gap-2"><div className="relative flex-1"><BadgePercent className="absolute left-3 top-3.5 size-4 text-indigo-600" /><input value={couponInput} onChange={(event)=>setCouponInput(event.target.value.toUpperCase())} placeholder="Coupon code" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm font-black outline-none dark:border-slate-700 dark:bg-slate-950" /></div><button type="button" onClick={()=>setCoupon(couponInput)} className="rounded-xl bg-slate-950 px-4 text-sm font-black text-white dark:bg-indigo-600">Apply</button></div>{couponCode&&<p className={`mt-2 text-xs font-bold ${couponValid?"text-emerald-600":"text-rose-600"}`}>{couponValid?`${couponCode} applied successfully`:"Coupon is not valid for this fare"}</p>}
            <div className="my-6 h-px bg-slate-100 dark:bg-slate-800" /><div className="flex items-end justify-between"><span className="font-black">Total payable</span><div className="text-right"><p className="text-3xl font-black">₹{fare.total.toLocaleString("en-IN")}</p><p className="text-xs text-slate-400">inclusive of taxes</p></div></div>
            <button type="button" onClick={pay} disabled={processing||passengers.length===0} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3.5 font-black text-white shadow-lg shadow-indigo-500/20 disabled:bg-slate-300">{processing?"Processing...":"Pay & confirm"}{!processing&&<ArrowRight className="size-4" />}</button>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs font-bold text-slate-400"><LockKeyhole className="size-3.5" /> PCI-style secure mock payment</p><div className="mt-5 flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"><ShieldCheck className="size-4 shrink-0" /> Your fare is locked during checkout.</div>
          </aside>
        </div>
      </div>
    </main>
  );
}
